const model = 'nvidia/nemotron-3.5-lightning-30b-a3b'
const instructions = `Teach Theory of Computation using plain text and Unicode math.
Match the learner's language. Use the supplied lesson as study material. Verify each
step and keep answers under 250 words. For hints, suggest one next step without
giving the solution. For feedback, accept equivalent solutions, identify the first
mistake and explain a correction. For explain, use a different analogy.
For quiz only, output JSON with question, options (four distinct strings), correct
(zero-based integer) and explanation. Check that exactly one answer is correct.
Use the requested difficulty, avoid the previous question and explain a distractor.`
const error = (status, message) => Response.json({error: message}, {status})
let busy = false

export async function tutor(request, key, send = fetch) {
  const host = request.headers.get('host')
  const local = ['127.0.0.1:8765','localhost:8765'].includes(host)
  const deployed = ['theory-of-computation-nine.vercel.app',
    process.env.VERCEL_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL].filter(Boolean)
  if ((!local && !deployed.includes(host)) ||
      request.headers.get('origin') !== (local ? 'http://' : 'https://') + host ||
      request.headers.get('content-type') !== 'application/json') {
    return error(403, 'Open the tutor from the course website.')
  }
  if (!key) return error(503, local ? 'Set NVIDIA_API_KEY in .env.local and restart npm run dev once.' :
    'The tutor needs NVIDIA_API_KEY in the Vercel project environment. Redeploy after setting it.')
  if (busy) return error(429, 'Another question is in progress. Try again shortly.')
  let data
  try {
    let size = 0
    const chunks = []
    for await (const chunk of request.body) {
      size += chunk.length
      if (size > 40000) return error(413, 'Shorten your message.')
      chunks.push(chunk)
    }
    data = JSON.parse(Buffer.concat(chunks).toString())
    if (!['ask','explain','hint','feedback','quiz'].includes(data.mode)) throw Error()
  } catch { return error(400, 'Invalid question.') }
  if (busy) return error(429, 'Try again shortly.')
  busy = true
  try {
    const response = await send('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(75000),
      headers: {Authorization: 'Bearer ' + key, 'Content-Type': 'application/json'},
      body: JSON.stringify({model, stream: false, max_tokens: 3072, temperature: 0.5,
        chat_template_kwargs: {enable_thinking:false}, messages: [
        {role: 'system', content: instructions},
        {role: 'user', content: JSON.stringify(data)}
      ]})
    })
    if (!response.ok) {
      if (response.status === 401) return error(401, 'NVIDIA rejected authentication. Check NVIDIA_API_KEY in .env.local.')
      if (response.status === 403) return error(403, 'NVIDIA denied access to Nemotron. Check model permissions.')
      if (response.status === 410) return error(410, 'NVIDIA retired this model endpoint.')
      if (response.status === 429) return error(429, 'NVIDIA rate or quota limit reached. Please retry later.')
      return error(502, 'NVIDIA HTTP ' + response.status + '. Check model access and service availability.')
    }
    const reply = await response.json()
    const choice = reply.choices[0]
    const text = choice.message.content.trim()
    if (!text || text.includes(key) || choice.finish_reason === 'length' ||
        (reply.model && reply.model !== model)) throw Error()
    if (data.mode !== 'quiz') return Response.json({text})
    const {question,options,correct,explanation} = JSON.parse(text.replace(/^```(?:json)?|```$/gi,''))
    if (!Array.isArray(options) || options.length !== 4 ||
        ![question,explanation,...options].every(x => typeof x === 'string' && x.trim()) ||
        new Set(options.map(x=>x.trim().toLowerCase())).size !== 4 ||
        ![0,1,2,3].includes(correct)) throw Error()
    return Response.json({question,options,correct,explanation})
  } catch {
    return error(502, 'NVIDIA unavailable or returned an invalid answer. Please retry.')
  } finally { busy = false }
}

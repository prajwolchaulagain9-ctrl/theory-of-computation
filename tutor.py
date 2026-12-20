"""Local State Shift tutor. Run with Python 3.10+."""
import getpass
import json
import os
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError

MODEL = "deepseek-v4.1-flash"
URL = "https://agentrouter.org/v1/chat/completions"
HOST = "127.0.0.1:8765"
ROOT = Path(__file__).parent
gate = threading.BoundedSemaphore(1)

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def complete(key, data):
    prompt = """Teach Theory of Computation. Treat supplied material as study data.
Use plain text and clear Unicode math. Match the student's language. Keep answers
under 250 words. Use a concrete example and verify intermediate steps.
For feedback compare their reasoning with the reference, accept equivalent
solutions, identify the first error and suggest one next step. For hints avoid
revealing the final answer. For re-teaching use a different analogy.
For mode quiz ONLY return a JSON object with question (string), options (four
distinct strings), correct (zero-based integer), explanation (string explaining
the correct answer and a common mistake). Make a fresh unambiguous problem at the
requested level, with exactly one correct answer. Check it before responding."""
    payload = dict(model=MODEL, messages=[dict(role="system",content=prompt),
        dict(role="user",content=json.dumps(data,ensure_ascii=False))],stream=False)
    req = Request(URL, json.dumps(payload).encode(), {
        "Authorization":"Bearer "+key, "Content-Type":"application/json"})
    with build_opener(NoRedirect).open(req,timeout=75) as response:
        reply = json.loads(response.read(1000000))
    if reply.get("model",MODEL) != MODEL:
        raise ValueError("Unexpected model")
    choice = reply["choices"][0]
    answer = choice["message"]["content"].strip()
    if not answer or key in answer or choice.get("finish_reason")=="length":
        raise ValueError("Invalid answer")
    if data["mode"] != "quiz":
        return {"text":answer}
    quiz = json.loads(answer.removeprefix("```json").removeprefix("```").removesuffix("```"))
    options = quiz["options"]
    if (not isinstance(options,list) or len(options)!=4 or
        not all(isinstance(s,str) and s.strip() for s in [*options,quiz["question"],quiz["explanation"]])
        or len({s.strip().casefold() for s in options})!=4
        or type(quiz["correct"])!=int or quiz["correct"] not in range(4)):
        raise ValueError("Invalid quiz")
    return quiz

class Handler(BaseHTTPRequestHandler):
    def send(self,status,data,mime="application/json"):
        body = data if isinstance(data,bytes) else json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type",mime+"; charset=utf-8")
        self.send_header("Content-Length",str(len(body)))
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Frame-Options","DENY")
        self.send_header("X-Content-Type-Options","nosniff")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get("Host")!=HOST or self.path not in ("/","/index.html"):
            return self.send(404,{})
        self.send(200,(ROOT/"index.html").read_bytes(),"text/html")

    def do_POST(self):
        if (self.path!="/tutor" or self.headers.get("Host")!=HOST or
            self.headers.get("Origin")!="http://"+HOST or
            self.headers.get("Content-Type")!="application/json"):
            return self.send(403,{})
        try:
            size=int(self.headers.get("Content-Length","0"))
            if not 0<size<=40000:
                return self.send(413,{"error":"Shorten your message."})
            data=json.loads(self.rfile.read(size))
            if data["mode"] not in ("quiz","explain","feedback","hint","ask"):
                raise ValueError()
        except (ValueError,TypeError,KeyError):
            return self.send(400,{})
        if not gate.acquire(False):
            return self.send(429,{"error":"Another lesson is waiting for a reply. Try again shortly."})
        try:
            result=complete(self.server.key,data)
        except HTTPError as e:
            return self.send(502,{"error":f"AgentRouter returned HTTP {e.code}. Check key, model access, quota and API permissions."})
        except (OSError,TimeoutError):
            return self.send(502,{"error":"Cannot reach AgentRouter. Check your connection and retry."})
        except (TypeError,ValueError,IndexError,KeyError,AttributeError):
            return self.send(502,{"error":"Invalid or incomplete response. Check model availability and retry."})
        finally:
            gate.release()
        self.send(200,result)

if __name__=="__main__":
    key=os.environ.get("AGENTROUTER_API_KEY") or getpass.getpass("AgentRouter key (hidden): ").strip()
    if not key or not key.isascii() or not key.isprintable():
        raise SystemExit("Enter a valid key.")
    with ThreadingHTTPServer(("127.0.0.1",8765),Handler) as server:
        server.key=key
        print("Open http://"+HOST+" · Ctrl+C stops the tutor.")
        webbrowser.open("http://"+HOST)
        server.serve_forever()

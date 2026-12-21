// Each block is a standalone assignment and a worked check, in lab order.
const assignments = `Make a truth table in row order TT, TF, FT, FF for ∧, ∨, ⊕, ¬a, ⇒ and ↔. Then apply XOR bit by bit to 0011 and 0101.
Enumerate and count A={a∈{1,2,3,4} | a<2 or a>3}, B={a∈ℕ | a<9}, C={a∈ℕ | 2<a<7}, D={i∈ℤ | i²≤9}. Which are subsets of others? Here ℕ begins at 1.
Write sets for natural numbers below five, integers above five, the words aa and ba, the empty word alone, no words and all even integers.
Now let A={1,3,4}, B={3,5}. Compute union, intersection, A−B, A×B and P(B).
~
Find the domains and images of f and g. Compute f(2), g(2,10) and g(4,f(4)). The five right columns give g(x,y) by y.
@x;f(x);6;7;8;9;10
@1;6;10;10;10;10;10
@2;7;7;8;9;10;6
@3;6;7;7;8;8;9
@4;7;9;8;7;6;10
@5;6;6;6;6;6;6
Describe the undirected graph in which each of 1,2,3 joins all of 4,5,6 with no other edges. Then test connectivity for edges 12,14,23,24,35,15 on five vertices and for 13,24 on four.
On vertices 1 through 5, draw all arrows satisfying a<b<a+3. Finish with the Icosian board below.
~
Insert arithmetic operations and parentheses in 3 1 3 6 to make 8, keeping the order.
Count from thumb to little finger and back without repeating endpoints. Where is 1000?
Starting closed, toggle every kth locker on pass k for 100 lockers and 100 passes. How many stay open?
Find one lighter coin among eight with a balance in the fewest weighings.
Measure four litres using only five- and three-litre jugs.
Can you split 44 identical coins into ten pockets with distinct counts?
Can dominoes tile an 8×8 board missing diagonally opposite corners?
~
Build a two-state machine for even parity of ones. Specify the start, finals and every transition. Predict ε, 0, 1, 11 and 101. Use the DFA builder to test your design.
=Start and accept E. Zero loops at E and O. One swaps them. The five runs end E,E,O,E,E. In a drawing put an incoming arrow at E and double its circle. A simulator may use λ for ε. Neither is an input bit.
~
Trace abba, babb, aaa and bbabba in the DFA, starting A with only D final. Record the state after each symbol.
@State;a;b
@A;C;B
@B;A;D
@C;D;A
@D;A;A
For the NFA start at 0. States 0 and 5 accept. Trace aa, aaaa, abbaa, babb, aaaba and abbbbbbbaab. Write the active set after each symbol.
@State;a;b
@0;1,3;∅
@1;1,2;∅
@2;5;∅
@3;∅;3,4
@4;∅;5
@5;∅;∅
=DFA paths are ACABA, ABABD, ACDA and ABDABDA. Only babb finishes at D.
For aaaa the sets are {0}→{1,3}→{1,2}→{1,2,5}→{1,2,5}. Only aaaa passes among these six. After abb, for example, the active set {3,4,5} has no a exit. A final reached early is insufficient.
~
Start A, accept C. On 0 then 1 the NFA rows are A→A,B and B→{A,C},∅ and C→∅,{A,B}. Test 10011010, 01010011, 00010111 and 0010010.
Draw a five-floor lift with u and d moving one floor and clamping at the limits. Start on 1 and accept 5.
Design DFAs over a,b for starting with a, ending in b, beginning or ending in b, starting with a and ending in b, containing ba, all a before b, and alternating letters.
=Only 0010010 passes. Its sets after each bit are A, A, B, AC, A, B, AC. Four u moves reach 5. A d leaves it.
For the first letter use permanent yes/no states. For the last letter overwrite memory at each step. Combine the two tests with a pair and select finals by OR or AND. For ba keep a pending b and make success permanent. For a*b* forbid a after the first b. For alternation keep the previous letter and trap any repeat.
~
Design machines for binary words that start and end in 01, do not end in 01, have different endpoints, have odd length, have evenly many zeros, or encode multiples of four.
Expand 0⁴, 1⁴, (10)³ and 10³. Enumerate {a,b,c}² and {a,b}³. How do you generate all words through length four on {a} and {a,b}?
=For the first condition include the overlap 01 itself as well as 01Σ*01. For the second complement a total suffix DFA. For different endpoints store first and last. Toggle on every bit for odd length and only zeros for zero parity. With leading zeros allowed, accept 0 or any word ending 00 for divisibility by four.
0000, 1111, 101010, 1000. Pairs are aa,ab,ac,ba,bb,bc,ca,cb,cc. Triples are aaa,aab,aba,abb,baa,bab,bba,bbb. Begin at ε and append each letter to every word at the previous length. Totals through length four are 5 and 31.
~
Which set contains every language over Σ? Construct a product DFA for an even number of a symbols where every a is immediately followed by b. Test ε, ab, abab and aabb.
=Every language is a subset of Σ*, giving P(Σ*). Pair E/O parity with clear, waiting and dead. Toggle parity on a. In clear an a starts waiting. In waiting another a kills the run. A b clears waiting. Dead stays dead. Start and accept only (E,clear). ε and abab pass. ab has odd parity and aabb violates adjacency.
For union accept either final component, for intersection both, and for difference only the first final with the second nonfinal.
~
Build the complement of a complete DFA. Construct a counterexample showing why the same shortcut fails for an NFA.
=Keep every transition and replace F by Q∖F. Each input has exactly one complete path, so its verdict reverses. Now let an NFA send s on a to both final f and nonfinal r. Flipping finals still accepts a through r. Determinize first, keeping ∅ as a sink when reachable.
~
Write pseudocode for a simulator with states, alphabet, start, finals and a table of destination sets. Test a missing edge, merged branches and ε.
=Initialize active to the ε-closure of {start}. For each symbol reject invalid alphabet entries, union the destinations of all active states, then close again. Accept when active intersects finals. A visited set stops free cycles. A missing move gives ∅, equal destinations merge, and empty input tests initial closure. For a DFA check every entry is a singleton and disallow free edges.
~
Determinize the NFA below. Start at A and accept C. Which of AC, BC, A and B is unreachable? Write one row per reachable set.
@State;0;1
@A;A;B
@B;A,C;∅
@C;∅;A,B
Repeat with five states starting A and finals D,E. Rows on 0 then 1 are A→{A,B},C and B→D,B and C→C,E and D→∅,D and E→∅,E.
Design NFAs for ending in aaa and for a 1 second from the right. Convert them too.
=Rows for the first machine are A→A,B and B→AC,∅ and AC→A,AB and AB→AC,B and ∅→∅,∅. Only AC accepts. BC is unreachable.
The second has A, AB, C, ABD, BC, E, BCD, CD, BE, ∅, BDE, DE, D. Eight contain D or E. For example ABD on 1 gives BCD.
For aaa, loop on both at the start and guess a chain of three a edges ending at a final with no exits. Track the trailing a count capped at three. For the second problem guess 1 then consume exactly one arbitrary bit. The DFA stores the last two bits padded with leading zeros.
~
Read + as union. Describe each expression in words. Try a shortest match and a near miss for each.
01+10, (ε+0)(ε+1), (0+ε)1*, Σ*0, 0*10*, Σ*0Σ*, Σ*001Σ*, Σ*000*Σ*, (011*)*, ΣΣ+ΣΣΣ, (ΣΣ)*, (ΣΣΣ)*, 0Σ*0+1Σ*1+0+1.
Over a,b let A mean starts with a and B mean ends with b. Construct A∪B, AB, L=(A∪B)AB and L*. Sketch ε-NFAs.
Find two members and two outsiders for a*b*, a(ba)*b, a*+b*, (aaa)*, Σ*aΣ*bΣ*aΣ*, aba+bab, (ε+a)b and (a+ba+bb)Σ*.
=In order these mean 01 or 10, one optional 0 then optional 1, optional leading zero then only ones, ends 0, exactly one 1, contains 0, contains 001, contains 00, repeated blocks of 0 followed by positive runs of ones, length 2 or 3, even length, length divisible by three, and matching endpoints on a nonempty word.
Substitute A=aΣ* and B=Σ*b. Branch on ε for union, link finishes to starts for concatenation and add bypass and repeat edges for star.
Sample pairs in/out in order are ε,ab / ba,aba · ab,abab / a,abb · aa,bb / ab,ba · ε,aaa / a,aa · aba,aabba / ab,baa · aba,bab / ε,ab · b,ab / a,bb · a,bb / ε,b.
~
Write fourteen binary expressions. Use X for either bit. Check ε and the shortest possible match.
1. Starts 1 and ends 0. 2. At least three ones. 3. Contains 0101. 4. Third bit is 0.
5. Starts 0 with odd length or 1 with even length. 6. Avoids 110. 7. Length at most five. 8. Anything except 11 and 111.
9. Every odd position is 1. 10. At least two zeros and at most one 1. 11. Only ε or 0. 12. Even zeros or exactly two ones. 13. No strings. 14. All nonempty strings.
=1. 1X*0
2. X*1X*1X*1X*
3. X*0101X*
4. XX0X*
5. (0∪1X)(XX)*
6. (0∪10)*1* because any run of ones before a zero has length at most one.
7. (ε∪X)⁵
8. X*0X* ∪ ε ∪ 1 ∪ 11111*
9. (1X)*(ε∪1)
10. Z00Z ∪ 0Z0 ∪ 00Z where Z=0*(ε∪1)0*. Place the possible 1 before, between or after two required zeros.
11. ε∪0
12. 1*(01*01*)* ∪ 0*10*10*
13. ∅
14. XX*
~
Convert to a GNFA. Start A loops on a,b. It may also go to B on a or C on b. B reaches D on a and C reaches D on b. Final D loops on both. Remove B,C,A,D in order.
=Attach fresh endpoints by ε. Removing B adds aa from A to D. Removing C adds bb in parallel. Removing A prefixes (a∪b)* and removing D adds the same suffix. Result (a∪b)*(aa∪bb)(a∪b)* finds identical neighbors. Test abba and abab.
~
Build cycles for unary lengths divisible by three and five. Join them by ε and eliminate their internal states. Compare the result with a single cycle of length fifteen. Does making every NFA state final guarantee acceptance of every word?
=Each cycle starts and accepts at residue zero. Elimination leaves (111)* ∪ (11111)*. Length 3 passes, whereas a fifteen-cycle tests the intersection. Even with all states final, a missing move can kill every path.
~
Generalize to multiples of n. Reverse a language recognized by an NFA with multiple finals. Compute 1*∅ and ∅*. Show that equally many occurrences of 01 and 10 is regular. Compare equally many zeros and ones.
=Use (aⁿ)* and n residue states. Reverse all edges, start from a fresh state with ε edges to the old finals and accept at the old start. A missing concatenation partner gives ∅. Zero repetitions give ∅*={ε}.
Each 01 raises the bit by one and 10 lowers it. Their difference telescopes to last minus first, so keep endpoints and also accept ε. Equal symbol counts instead intersected with 0*1* give 0ⁿ1ⁿ, impossible for a DFA. Unequal symbol counts are its complement and also nonregular.
~
Recognize comments opened by @= and closed by =@. Test @==@, @=abc=@ and @=x=@y=@. Compare a greedy full match with stopping at the first closer. Extend your simulator to generate a DFA.
=For nonoverlapping delimiters and unrestricted content, @=Σ*=@ matches all three. To stop at the first closer, remember whether the previous body symbol was = and close when @ follows it. Reject trailing text for a single comment. The last input now fails. For determinization, queue the initial closure, compute each symbol’s successor set and add unseen sets until no row remains.
~
Find the least positive pumping length for aab*, a*b*, aab∪a*b*, (01)*, {ε}, b*ab*ab*, 10(11*0)*0, {1011} and Σ*. Give both an upper bound and a word ruling out smaller values.
=In order 3,1,1,2,1,3,4,5,1. In aab* the word aa cannot shrink, but every longer word has a b at position three. The union adds nothing. Pump a whole pair in (01)*. Exactly two a symbols force a b among the first three letters of every long enough member.
For 10(11*0)*0 the word 100 cannot shrink. Longer words start 1010 or 1011. Pump the first inner 10 in the former or one of two adjacent inner ones in the latter. Bound 4 works even though there is no length-four member. The first pumpable word alone does not determine the minimum.
~
Assume a DFA accepts exactly 0ⁿ1ⁿ. For arbitrary p choose a long word, bound every legal loop and derive contradictions by pumping both up and down.
=Choose 0ᵖ1ᵖ of length 2p. From |xy|≤p and |y|>0 get y=0ᵈ with 1≤d≤p. Two copies give p+d zeros and deletion gives p−d. Neither equals p. Both violate the required universal repetition claim.
~
Prove binary copies ww nonregular using (0ᵖ1)². Then prove aⁱbʲcᵏ with i<j<k nonregular using counts p,p+1,p+2.
=Every legal loop is in the first zero run. Repeating it changes only that run. A square ending in 1 with exactly two ones must have identical zero runs before each 1. For the second word repeating the loop adds at least one a, so i≥j.
~
Choose witnesses for i>j in aⁱbʲ and i>j>k in aⁱbʲcᵏ. Which repetition count defeats every legal split?
=Choose a^(p+1)b^p and a^(p+2)b^(p+1) with zero c symbols. Both satisfy the strict inequalities. Deleting any legal y removes at least one a and makes the first count no greater than the second.
~
Play both sides. Defend even unary length, odd a count or even b count in a*b*, and positive repetitions of abab. Challenge even palindromes and words with fewer a than b. Explain why trying p=4 alone proves nothing.
=Use whole pairs for even unary length, two parity bits and a phase for the OR test, and a four-state cycle plus a fresh nonfinal start for (abab)⁺. For palindromes take aᵖb²ᵖaᵖ and delete a leading loop. For fewer a symbols take aᵖb^(p+1) and double the loop. These witnesses work for arbitrary p, which a single play cannot establish.
~
ADD contains true binary equations u=v+w. Show it is nonregular without relying on leading zeros. Then prove unary powers of two nonregular.
=Use 1ᵖ=0+1ᵖ. Repeating a loop before the equals sign increases only the left value. For powers take 1ᴺ with N=2ᵏ>p. Repeating the loop twice in total adds d with 1≤d≤p. N<N+d<2N skips every power of two.
~
For L={aⁱbʲcᵏ | j≠i or j≠k}, try counts p,p+p!,p+p!. Find a repetition count depending on the loop length d. Give another proof by closure.
=Since 1≤d≤p, d divides p!. Use 1+p!/d total copies. All three counts become p+p!, outside L. Alternatively a*b*c* minus L gives equal triples. If regular, erasing c by a homomorphism would give regular aⁿbⁿ, a contradiction.
~
Start at accepting A. A free move pushes ○ and enters B. From B read 0, push ● and enter C. From C read 0 and return to B unchanged. From B or D read 1 and pop ● into D. From D pop ○ for free into final E.
Trace 0001, 00001, 001, 0011 and 000011. Give the language and explain ε.
=After each complete pair of zeros the control is B with one extra ●. A lone unmatched zero leaves C unable to read 1. The verdicts are reject, reject, accept, reject, accept. The language is 0²ⁿ1ⁿ for n≥0. ε accepts at A.
For 001 the configurations after the initial free move have stacks ○, ●○, ●○, ○, empty and states B,C,B,D,E.
~
Start R with R→XRX or S, S→aTb or bTa, T→XTX or X or ε, X→a or b. Which words can it generate? Distinguish T⇒aba from T⇒*aba.
For A→bbAb or B and B→aB or ε, derive bbab, bbb, a⁶ and b⁴a³b².
Finally S→aAbb or bBaa, A→aAbb or ε, B→bBaa or ε. Test aabbbb, bbaaaa, aabb and baa.
=The first grammar forces one mismatched symmetric pair. It generates nonpalindromes. T needs multiple moves such as T⇒XTX⇒XXX⇒*aba. Zero steps allow T⇒*T.
The second grammar gives b²ⁿaᵐbⁿ. Choose (n,m)=(1,1),(1,0),(0,6),(2,3). The last grammar doubles the second block relative to the first with opposite symbols. Only aabb fails.
~
Parse a+a×a and (a+a)×a under E→E+T or T, T→T×F or F, F→(E) or a. Convert an NFA edge A→B on 1 into a grammar rule.
Design a grammar and stack strategy for (ab)ⁿ or a⁴ⁿb³ⁿ. Adapt to bⁿabⁿ, wcwᴿ, wwᴿ and palindromes of length divisible by three.
=The first tree splits at + and the second at ×. A→1B follows the edge. Add ε at finals.
Use S→U or V, U→abU or ε, V→aaaaVbbb or ε. Choose a branch, either check pairs directly or push per four a symbols and pop per three b symbols.
Wrap the center a with b pairs for bⁿabⁿ. For wcwᴿ wrap c with matching letters. For wwᴿ wrap ε instead. For all palindromes allow ε or one central letter. Track length modulo 3 alongside a palindrome PDA and require remainder zero.
~
Show ambiguity of E→E+E or E×E or (E) or a. Give grammars for equal a,b counts, a central b, and aⁱbʲ with i≥j. Design a PDA for a b in the second half. Why is adding S→SS unsafe for star?
=The word a+a×a means either (a+a)×a or a+(a×a). For equal counts use S→aSbS or bSaS or ε, splitting at the first return to equal counts. For a central b use S→XSX or b with X→a or b. For i≥j use S→aS or aSb or ε.
Guess a split uv, push per letter of u and pop per letter of v. Require a b in v and no underflow. The suffix can be shorter. Adding S→SS misses ε for S→a and may affect nested uses of S. Use a fresh start Z→SZ or ε.
~
Extend your NFA simulator to handle a stack and free moves. Explain how to avoid reporting a false rejection on an infinite branch.
=Queue triples (state, position, full stack). For each legal transition consume zero or one symbol, check the pop condition and add the replacement. Deduplicate identical triples. Accept at an exhausted input in a final state. An empty queue proves rejection. A resource limit means unknown. A free push loop can create infinitely many distinct stacks.
~
Trace unary lengths 1 through 12. The first zero is erased to mark the left boundary. During each sweep ignore ×, cross out the first remaining zero and then every other live zero. If none remain at the start of a sweep, accept. Reject a positive even number of remaining zeros. Otherwise rewind to the erased boundary.
=The erased first zero counts as one implicit survivor. With 4 zeros, cross off positions 2 and 4, rewind, cross off position 3, rewind, then accept. The represented count goes 4→2→1. Lengths 1,2,4,8 accept. Odd lengths above one fail immediately. The other even lengths reduce to 3 or 5. The lesson simulator keeps the first zero visible.
~
Trace 1010110 starting in q. Each entry means next state, write, move. Which of 0000, 0100, 1010 and 0110 halt?
@State;0;1;□
@q;q,0,R;p,0,R;q,□,R
@p;q,0,L;accept,1,R;q,0,L
For a branching machine start q₀ on 1010. First write 0 and move right into q₁. In q₁ either write 1 and move right staying there, or leave the symbol and move left into q₂. In q₂ move left on 1, accept moving right on 0 and reject on blank. Find an accepting path of exactly five moves.
=The first machine erases each 1 and checks its neighbor. Only adjacent 11 halts, so only 0110 among the four. In 1010110 it reaches 00000 p 10 and accepts next. Otherwise q runs right on blanks forever.
For the second, q₀ 1010 → 0 q₁ 010 → 01 q₁ 10 → 0 q₂ 110 → q₂ 0110 → 0 accept 110. Do not count already halted paths again.
~
On a blank binary tape with n working states, maximize the number of ones left by a halting machine. Why can’t exhaustive enumeration alone solve Busy Beaver? Design a two-tape unary squaring machine.
=There are finitely many tables for each n, but some never halt. A computable maximum running time for halting tables would decide blank-tape halting by simulation up to that bound. Even a computable bound on ones would suffice by transforming a machine to append a tally per simulated step on an extra track and encoding tracks on one tape.
For 1ⁿ, mark one fresh input symbol per outer pass. For each pass scan all n input symbols, marked or unmarked, appending a 1 on tape two for each. With n=3 the output grows 3→6→9. On one tape separate input and output and mark the current scan position before each trip.`.split('\n~\n').map(block=>block.split('\n='))

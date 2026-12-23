// Text, lessons and templates for each topic page.
window.TOPICS = [
{
  id: "adhoc",
  name: "Implementation & ad hoc",
  short: "Ad hoc",
  color: "#f28c28",
  seen: 11,
  blurb: "No named algorithm. You read carefully, find the one observation, and code it without bugs. These are the first problems every ECPC team solves.",
  spot: [
    "Small limits, or a statement that is mostly a story with rules to follow.",
    "The sample output can be explained by hand in a minute.",
    "Nothing you know (graph, DP, search) seems to fit."
  ],
  ideas: [
    [1,"Read input fast, use long long, and print exactly what is asked."],
    [1,"Work through n = 1, 2, 3 on paper and look for a pattern."],
    [2,"Simulate step by step when the total number of steps is under about 10^8."],
    [3,"Find an invariant: a sum, parity or count that never changes."],
    [3,"Split into cases, and check that the cases cover everything."]
  ],
  traps: [
    "int overflow: anything above about 2 × 10^9 needs long long.",
    "Forgetting to reset arrays between test cases.",
    "Missing the smallest input, such as n = 1."
  ],
  lessons: [
    ["Ad Hoc Problems","https://usaco.guide/bronze/ad-hoc"],
    ["Casework","https://usaco.guide/bronze/casework"],
    ["Simulation","https://usaco.guide/bronze/simulation"],
    ["Additional Practice for USACO Bronze","https://usaco.guide/bronze/bronze-conclusion"]
  ],
  videos: [
    ["Mansoura: ad hoc problems","https://youtu.be/us7rcbGxq0g"]
  ],
  code: [
    ["Contest starter", String.raw`#include <bits/stdc++.h>
using namespace std;
using ll = long long;

void solve() {
    int n;
    cin >> n;
    vector<ll> a(n);
    for (auto &x : a) cin >> x;
    cout << accumulate(a.begin(), a.end(), 0LL) << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t = 1;
    cin >> t;            // delete this line if there is one test
    while (t--) solve();
}`]
  ]
},
{
  id: "search",
  name: "Complete search & recursion",
  short: "Search",
  color: "#e02d3c",
  seen: 7,
  blurb: "Try every possibility, and be smart about which ones to skip. When limits are small, this is the intended answer.",
  spot: [
    "n is at most about 20 (subsets) or 10 (orderings).",
    "You can check one candidate answer quickly.",
    "The statement asks for any arrangement that satisfies some rules."
  ],
  ideas: [
    [1,"Nested loops over pairs or triples when n is at most a few hundred."],
    [2,"Subsets with bitmasks: 2^n candidates."],
    [2,"Orderings with next_permutation: n! candidates."],
    [2,"Backtracking: build the answer piece by piece and undo each choice."],
    [4,"Meet in the middle: split 40 items into two halves of 20."]
  ],
  traps: [
    "Not undoing a change after the recursive call.",
    "Pruning too late. Reject a bad partial answer before you go deeper.",
    "Estimating n! wrongly: 10! is 3.6 million, 12! is 479 million."
  ],
  lessons: [
    ["Basic Complete Search","https://usaco.guide/bronze/intro-complete"],
    ["Complete Search with Recursion","https://usaco.guide/bronze/complete-rec"],
    ["Meet In The Middle","https://usaco.guide/gold/meet-in-the-middle"]
  ],
  videos: [
    ["Mansoura: bitmasks and complete search","https://www.youtube.com/watch?v=H2yaBzB5LtM"],
    ["Mansoura: recursion and backtracking","https://www.youtube.com/watch?v=yWRV8RGhsCw"]
  ],
  code: [
    ["All subsets", String.raw`// Closest split of the items into two groups (n <= 20)
ll bestSplit(const vector<ll> &w) {
    int n = w.size();
    ll total = accumulate(w.begin(), w.end(), 0LL), best = LLONG_MAX;
    for (int mask = 0; mask < (1 << n); mask++) {
        ll s = 0;
        for (int i = 0; i < n; i++)
            if (mask >> i & 1) s += w[i];
        best = min(best, llabs(total - 2 * s));
    }
    return best;
}`],
    ["Backtracking (n queens)", String.raw`int n, ways = 0;
bool col[20], d1[40], d2[40];

void place(int r) {
    if (r == n) { ways++; return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r + c] || d2[r - c + n]) continue;
        col[c] = d1[r + c] = d2[r - c + n] = true;
        place(r + 1);
        col[c] = d1[r + c] = d2[r - c + n] = false;  // undo
    }
}`]
  ]
},
{
  id: "sorting",
  name: "Sorting, sets & STL",
  short: "Sorting",
  color: "#ffc21a",
  seen: 3,
  blurb: "Sorting makes hidden order visible, and sets and maps answer \"have I seen this?\" quickly. Know the STL well enough to use it without looking it up.",
  spot: [
    "The order of the input does not matter.",
    "You need the smallest, largest or next larger item again and again.",
    "People arrive and leave, or intervals overlap."
  ],
  ideas: [
    [1,"sort in O(n log n), then compare neighbours."],
    [2,"map and set for counting and lookups; lower_bound for the next larger key."],
    [2,"Turn intervals into start and end events, then sort the events."],
    [3,"Custom comparators and sorting by two keys."],
    [3,"Coordinate compression when values are huge but there are few of them."],
    [4,"Ordered set (PBDS) for \"how many are smaller than x\"."]
  ],
  traps: [
    "A comparator that uses <= instead of < can crash.",
    "Calling lower_bound(all) on a set is slow. Use s.lower_bound(x).",
    "unordered_map can be hacked on Codeforces. Use map if you are unsure."
  ],
  lessons: [
    ["Introduction to Sorting","https://usaco.guide/bronze/intro-sorting"],
    ["Introduction to Sets & Maps","https://usaco.guide/bronze/intro-sets"],
    ["Custom Comparators and Coordinate Compression","https://usaco.guide/silver/sorting-custom"],
    ["More Operations on Sorted Sets","https://usaco.guide/gold/intro-sorted-sets"],
    ["Priority Queues","https://usaco.guide/silver/priority-queues"]
  ],
  videos: [
    ["Mansoura: STL, part 1","https://youtu.be/dMlhdQuqH38"],
    ["Mansoura: STL, part 2","https://youtu.be/QMXVmnbjU4M"]
  ],
  code: [
    ["Most guests at once (events)", String.raw`int mostAtOnce(const vector<pair<int,int>> &visits) {
    vector<pair<int,int>> ev;
    for (auto [arrive, leave] : visits) {
        ev.push_back({arrive, 1});
        ev.push_back({leave, -1});
    }
    sort(ev.begin(), ev.end());   // at equal times, leaving comes first
    int now = 0, best = 0;
    for (auto [time, d] : ev) best = max(best, now += d);
    return best;
}`],
    ["Coordinate compression", String.raw`vector<int> compress(const vector<int> &a) {
    vector<int> v = a;
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());
    vector<int> id;
    for (int x : a)
        id.push_back(lower_bound(v.begin(), v.end(), x) - v.begin());
    return id;
}`]
  ]
},
{
  id: "windows",
  name: "Prefix sums, two pointers & windows",
  short: "Windows",
  color: "#9bd66f",
  seen: 1,
  blurb: "Answer questions about ranges in O(1) after one pass, or slide two ends along the array instead of checking every pair.",
  spot: [
    "Words like subarray, consecutive or segment.",
    "Many sum queries with no updates.",
    "Growing the range only makes a condition harder to keep."
  ],
  ideas: [
    [1,"Prefix sums: sum of l..r is p[r] - p[l-1]."],
    [2,"Count subarrays with sum x using a map of earlier prefix sums."],
    [2,"Difference array: many range updates, then read the result once."],
    [2,"Two pointers: move the left end only forward."],
    [3,"2D prefix sums for rectangles."],
    [3,"Monotonic deque for the minimum of a sliding window."]
  ],
  traps: [
    "Two pointers fails for \"sum equals x\" when values can be negative. Use prefix sums and a map.",
    "Off by one between 0-based and 1-based prefix arrays.",
    "Prefix sums that overflow int."
  ],
  lessons: [
    ["Introduction to Prefix Sums","https://usaco.guide/silver/prefix-sums"],
    ["More on Prefix Sums","https://usaco.guide/silver/more-prefix-sums"],
    ["Two Pointers","https://usaco.guide/silver/two-pointers"],
    ["Sliding Window","https://usaco.guide/gold/sliding-window"]
  ],
  videos: [
    ["Mansoura: ad hoc and two pointers","https://youtu.be/gOK0JyiEkWI"]
  ],
  code: [
    ["Longest window with at most k distinct values", String.raw`int longest(const vector<int> &a, int k) {
    map<int,int> cnt;
    int best = 0;
    for (int l = 0, r = 0; r < (int)a.size(); r++) {
        cnt[a[r]]++;
        while ((int)cnt.size() > k) {
            if (--cnt[a[l]] == 0) cnt.erase(a[l]);
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`],
    ["Subarrays with sum x", String.raw`ll countSum(const vector<int> &a, ll x) {
    map<ll,int> seen;
    seen[0] = 1;
    ll sum = 0, ans = 0;
    for (int v : a) {
        sum += v;
        auto it = seen.find(sum - x);
        if (it != seen.end()) ans += it->second;
        seen[sum]++;
    }
    return ans;
}`]
  ]
},
{
  id: "binsearch",
  name: "Binary search",
  short: "Binary",
  color: "#2e9e4f",
  seen: 2,
  blurb: "If a guess can be checked, and every larger guess also works, you do not need to compute the answer. You search for it.",
  spot: [
    "\"Minimize the maximum\" or \"maximize the minimum\".",
    "The answer is a time, a size or a distance up to 10^9 or 10^18.",
    "Checking whether X is enough is much easier than finding the best X."
  ],
  ideas: [
    [1,"lower_bound and upper_bound on a sorted array."],
    [2,"Binary search on the answer with a yes/no check."],
    [3,"Prove the check is monotonic before you code it."],
    [4,"Binary search on real numbers: run a fixed 100 steps."],
    [4,"Ternary search for a function that falls, then rises."]
  ],
  traps: [
    "Overflow in the check. Stop early once the total is large enough.",
    "Infinite loops from mixing lo = mid with mid rounded down.",
    "An upper bound that is too small."
  ],
  lessons: [
    ["Binary Search on a Sorted Array","https://usaco.guide/silver/binary-search-sorted-array"],
    ["Binary Search","https://usaco.guide/silver/binary-search"],
    ["Optimizing Unimodal Functions","https://usaco.guide/gold/ternary-search"]
  ],
  videos: [
    ["Mansoura: binary search (second half)","https://youtu.be/gOK0JyiEkWI"]
  ],
  code: [
    ["First value that works", String.raw`// ok(x) is false, false, ..., true, true. ok(hi) must be true.
template <class F>
ll firstTrue(ll lo, ll hi, F ok) {
    while (lo < hi) {
        ll mid = lo + (hi - lo) / 2;
        if (ok(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

// Least time for machines k[i] to make t products
ll factory(const vector<ll> &k, ll t) {
    ll hi = *min_element(k.begin(), k.end()) * t;
    return firstTrue(0, hi, [&](ll time) {
        ll made = 0;
        for (ll x : k) {
            made += time / x;
            if (made >= t) return true;   // also avoids overflow
        }
        return false;
    });
}`]
  ]
},
{
  id: "greedy",
  name: "Greedy & constructive",
  short: "Greedy",
  color: "#17a398",
  seen: 12,
  blurb: "Make the best local choice every time, and be able to say why it is safe. Greedy and constructive problems were the most common type in the 2026 ECPC problems on this site.",
  spot: [
    "There is a natural order to process things in.",
    "The output is any valid construction, not one number.",
    "n is large (10^5 or more) but there is no obvious structure for DP."
  ],
  ideas: [
    [1,"Sort, then take items one at a time."],
    [2,"Interval scheduling: always take the interval that ends first."],
    [3,"Exchange argument: show that swapping two neighbours never helps."],
    [3,"Constructive: solve n = 1 to 5 by brute force and copy the pattern."],
    [4,"Greedy with undo: keep the choices in a priority queue and drop the worst."]
  ],
  traps: [
    "Trusting a greedy that only passes the samples. Test it against brute force.",
    "Sorting by the wrong key. Derive the key from the exchange argument.",
    "Forgetting to print -1 when no construction exists."
  ],
  lessons: [
    ["Introduction to Greedy Algorithms","https://usaco.guide/bronze/intro-greedy"],
    ["Greedy Algorithms with Sorting","https://usaco.guide/silver/greedy-sorting"]
  ],
  videos: [],
  code: [
    ["Most non-overlapping intervals", String.raw`int mostMovies(vector<pair<int,int>> v) {   // {start, end}
    sort(v.begin(), v.end(), [](auto &a, auto &b) {
        return a.second < b.second;
    });
    int count = 0, free = INT_MIN;
    for (auto [s, e] : v)
        if (s >= free) { count++; free = e; }
    return count;
}`],
    ["Stress test script (bash)", String.raw`# gen makes a random small test, brute is slow but correct
for i in $(seq 1 1000); do
  ./gen $i > in.txt
  ./sol < in.txt > a.txt
  ./brute < in.txt > b.txt
  cmp -s a.txt b.txt || { echo "differs on test $i"; break; }
done`]
  ]
},
{
  id: "numbers",
  name: "Discrete: number theory",
  short: "Numbers",
  color: "#1f7ae0",
  seen: 6,
  blurb: "Divisors, primes, remainders and fast powers. The theory is discrete math. The work is making it run in time.",
  spot: [
    "The answer is asked modulo 10^9 + 7 or 998244353.",
    "Words like divisible, prime, gcd, lcm or remainder.",
    "A number goes up to 10^12, so only about 10^6 steps (its square root) are allowed."
  ],
  ideas: [
    [1,"gcd and lcm; check divisors up to the square root."],
    [2,"Sieve of Eratosthenes up to 10^7."],
    [2,"Fast exponentiation in O(log n)."],
    [3,"Loop over multiples: n/1 + n/2 + ... is only n log n."],
    [3,"Modular inverse with Fermat: a^(p-2) mod p."],
    [4,"Matrix exponentiation for linear recurrences with huge n."],
    [5,"Extended Euclid and the Chinese remainder theorem."]
  ],
  traps: [
    "Negative remainders in C++. Use ((x % m) + m) % m.",
    "Multiplying two numbers near 10^18 overflows. Use __int128.",
    "Dividing under a modulus. Multiply by the inverse instead."
  ],
  lessons: [
    ["Divisibility","https://usaco.guide/gold/divisibility"],
    ["Modular Arithmetic","https://usaco.guide/gold/modular"],
    ["Matrix Exponentiation","https://usaco.guide/plat/matrix-expo"],
    ["Extended Euclidean Algorithm","https://usaco.guide/adv/extend-euclid"]
  ],
  videos: [
    ["Mansoura: number theory 1","https://youtu.be/Vp9MMqbOvKo"],
    ["Mansoura: number theory 2","https://www.youtube.com/watch?v=h0_GsF1fZqU"]
  ],
  code: [
    ["Fast power", String.raw`const ll MOD = 1e9 + 7;

ll power(ll b, ll e, ll m = MOD) {
    ll r = 1 % m;
    b %= m;
    for (; e > 0; e >>= 1) {
        if (e & 1) r = r * b % m;
        b = b * b % m;
    }
    return r;
}`],
    ["Smallest prime factor sieve", String.raw`vector<int> spf;   // smallest prime factor of every number

void sieve(int n) {
    spf.assign(n + 1, 0);
    for (int i = 2; i <= n; i++) {
        if (spf[i]) continue;
        for (int j = i; j <= n; j += i)
            if (!spf[j]) spf[j] = i;
    }
}

vector<pair<int,int>> factor(int x) {   // {prime, exponent}
    vector<pair<int,int>> f;
    while (x > 1) {
        int p = spf[x], e = 0;
        while (x % p == 0) x /= p, e++;
        f.push_back({p, e});
    }
    return f;
}`]
  ]
},
{
  id: "counting",
  name: "Discrete: combinatorics & probability",
  short: "Counting",
  color: "#8fd3f4",
  seen: 6,
  blurb: "How many ways, and how likely. Most of these problems become one formula once you find the right thing to count.",
  spot: [
    "\"In how many ways\", \"modulo 10^9 + 7\", or \"expected value\".",
    "Brute force would list every arrangement.",
    "The limits allow O(n) or O(n log n) but the count itself is huge."
  ],
  ideas: [
    [1,"Multiply independent choices; add separate cases."],
    [3,"Binomials from precomputed factorials and inverse factorials."],
    [3,"Stars and bars: n items into k boxes gives C(n+k-1, k-1)."],
    [3,"Linearity of expectation: add up each part, even if the parts depend on each other."],
    [4,"Inclusion-exclusion: add singles, subtract pairs, add triples."],
    [4,"Catalan numbers for brackets and paths."],
    [5,"Burnside's lemma when rotations count as the same."]
  ],
  traps: [
    "Counting the same arrangement twice.",
    "C(n, k) with k < 0 or k > n must return 0.",
    "Printing a decimal when a modular fraction is asked for."
  ],
  lessons: [
    ["Combinatorics","https://usaco.guide/gold/combo"],
    ["Inclusion-Exclusion Principle","https://usaco.guide/plat/PIE"],
    ["Catalan Numbers","https://usaco.guide/adv/catalan"]
  ],
  videos: [
    ["Mansoura: counting, part 1","https://youtu.be/DXuvPD7EnQ4"]
  ],
  code: [
    ["Binomials under a modulus", String.raw`const ll MOD = 1e9 + 7;
vector<ll> fact, inv;

ll power(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void init(int n) {
    fact.assign(n + 1, 1);
    inv.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
}

ll C(int n, int k) {
    if (k < 0 || k > n) return 0;
    return fact[n] * inv[k] % MOD * inv[n - k] % MOD;
}`]
  ]
},
{
  id: "bits",
  name: "Bitwise & XOR",
  short: "Bits",
  color: "#2b3fb8",
  seen: 8,
  blurb: "Treat a number as a row of switches. XOR problems look hard until you handle each bit on its own.",
  spot: [
    "AND, OR or XOR appears in the statement.",
    "Sums over all pairs or subarrays of some bit operation.",
    "A small set (n up to 20) that you want to store in one int."
  ],
  ideas: [
    [1,"Test, set and flip a bit: x >> i & 1, x | 1 << i, x ^ 1 << i."],
    [2,"x ^ x = 0, so equal prefixes cancel: xor of l..r is p[r] ^ p[l-1]."],
    [3,"Count each bit separately, then multiply by its value."],
    [3,"Go from the highest bit down when you maximize."],
    [4,"Binary trie for the maximum XOR with an earlier number."],
    [4,"XOR basis: every reachable XOR from at most 60 numbers."],
    [5,"Sum over subsets DP in O(n 2^n)."]
  ],
  traps: [
    "1 << 40 overflows. Write 1LL << 40.",
    "== binds tighter than &. Write (x & 1) == 0.",
    "a + b = (a ^ b) + 2 (a & b). It is easy to forget and often the key."
  ],
  lessons: [
    ["Intro to Bitwise Operators","https://usaco.guide/silver/intro-bitwise"],
    ["XOR Basis","https://usaco.guide/adv/xor-basis"],
    ["Sum over Subsets DP","https://usaco.guide/plat/dp-sos"]
  ],
  videos: [
    ["Mansoura: bitmasks","https://www.youtube.com/watch?v=H2yaBzB5LtM"]
  ],
  code: [
    ["XOR basis", String.raw`struct Basis {
    ll b[60] = {};
    bool add(ll x) {               // false if x was already reachable
        for (int i = 59; i >= 0; i--) {
            if (!(x >> i & 1)) continue;
            if (!b[i]) { b[i] = x; return true; }
            x ^= b[i];
        }
        return false;
    }
    ll maxXor() const {
        ll r = 0;
        for (int i = 59; i >= 0; i--) r = max(r, r ^ b[i]);
        return r;
    }
};`],
    ["Every submask of a mask", String.raw`// Over all masks of n bits this is 3^n steps in total
vector<int> submasks(int mask) {
    vector<int> out;
    for (int s = mask; ; s = (s - 1) & mask) {
        out.push_back(s);
        if (s == 0) break;
    }
    return out;
}`]
  ]
},
{
  id: "games",
  name: "Game theory",
  short: "Games",
  color: "#7a3fb8",
  seen: 2,
  blurb: "Two perfect players, and you say who wins. Compute small cases by brute force, and the rule usually shows itself.",
  spot: [
    "Two players alternate moves and both play optimally.",
    "The last player to move wins or loses.",
    "Several independent piles or boards."
  ],
  ideas: [
    [2,"A position is winning if some move leads to a losing one."],
    [2,"Look for symmetry: copy the move of the opponent."],
    [2,"Nim: the first player wins if the XOR of the piles is not 0."],
    [4,"Grundy numbers: the mex of the positions you can reach."],
    [4,"Independent games: XOR their Grundy numbers."]
  ],
  traps: [
    "Guessing from the samples. Print the first 30 positions with brute force first.",
    "Using Nim when the two players have different moves.",
    "Games with scores need DP, not Grundy numbers."
  ],
  lessons: [
    ["Game Theory","https://usaco.guide/adv/game-theory"]
  ],
  videos: [
    ["Mansoura: game theory","https://youtu.be/ediW8zR4dEY"],
    ["Mansoura: game theory practice contest","https://vjudge.net/contest/626181"]
  ],
  code: [
    ["Grundy numbers", String.raw`// One pile; a move removes any amount from the list moves
vector<int> grundy(int n, const vector<int> &moves) {
    vector<int> g(n + 1);
    for (int x = 1; x <= n; x++) {
        set<int> reach;
        for (int m : moves)
            if (m <= x) reach.insert(g[x - m]);
        while (reach.count(g[x])) g[x]++;     // mex
    }
    return g;
}
// Several piles: the first player wins if the XOR of g[pile] is not 0`]
  ]
},
{
  id: "graphs",
  name: "Graphs: traversal & connectivity",
  short: "Graphs",
  color: "#f58ac0",
  seen: 1,
  blurb: "Points and connections. Learn to see the graph in a story about cities, friends or a grid, and then BFS, DFS or DSU does the work.",
  spot: [
    "Roads, friendships, prerequisites, or cells you can step between.",
    "\"Is it possible to reach\", \"how many groups\", \"fewest steps\".",
    "Every state has a few moves to other states."
  ],
  ideas: [
    [1,"DFS or BFS to find components, on lists and on grids."],
    [2,"BFS gives the fewest steps when every edge costs 1."],
    [2,"Two-colouring to test for a bipartite graph."],
    [2,"Topological order for prerequisites; DP along that order."],
    [2,"DSU merges groups in nearly O(1)."],
    [3,"Functional graphs: one edge out of each node, jump by powers of two."],
    [4,"Strongly connected components and 2-SAT."],
    [4,"Bridges and articulation points."]
  ],
  traps: [
    "Recursion 10^6 deep can overflow the stack.",
    "Marking a node visited when you pop it, not when you push it, makes BFS slow.",
    "Assuming the graph is connected."
  ],
  lessons: [
    ["Introduction to Graphs","https://usaco.guide/bronze/intro-graphs"],
    ["Graph Traversal","https://usaco.guide/silver/graph-traversal"],
    ["Flood Fill","https://usaco.guide/silver/flood-fill"],
    ["Introduction to Functional Graphs","https://usaco.guide/silver/func-graphs"],
    ["Shortest Paths with Unweighted Edges","https://usaco.guide/gold/unweighted-shortest-paths"],
    ["Disjoint Set Union","https://usaco.guide/gold/dsu"],
    ["Topological Sort","https://usaco.guide/gold/toposort"],
    ["Strongly Connected Components","https://usaco.guide/adv/SCC"],
    ["BCCs and 2CCs","https://usaco.guide/adv/BCC-2CC"]
  ],
  videos: [
    ["Mansoura: graphs and DFS","https://www.youtube.com/watch?v=crRWp-U0UrM"],
    ["Mansoura: BFS and graph applications","https://www.youtube.com/watch?v=AuGNPvbfy4A"]
  ],
  code: [
    ["BFS on a grid", String.raw`int steps(const vector<string> &g, int sr, int sc, int tr, int tc) {
    int n = g.size(), m = g[0].size();
    vector<vector<int>> d(n, vector<int>(m, -1));
    queue<pair<int,int>> q;
    d[sr][sc] = 0;
    q.push({sr, sc});
    int dr[] = {0, 0, 1, -1}, dc[] = {1, -1, 0, 0};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int a = r + dr[k], b = c + dc[k];
            if (a < 0 || b < 0 || a >= n || b >= m) continue;
            if (g[a][b] == '#' || d[a][b] != -1) continue;
            d[a][b] = d[r][c] + 1;
            q.push({a, b});
        }
    }
    return d[tr][tc];   // -1 if unreachable
}`],
    ["Disjoint set union", String.raw`struct DSU {
    vector<int> p;                       // negative = size of the group
    DSU(int n) : p(n, -1) {}
    int find(int x) { return p[x] < 0 ? x : p[x] = find(p[x]); }
    int size(int x) { return -p[find(x)]; }
    bool join(int a, int b) {
        a = find(a), b = find(b);
        if (a == b) return false;
        if (p[a] > p[b]) swap(a, b);
        p[a] += p[b];
        p[b] = a;
        return true;
    }
};`]
  ]
},
{
  id: "paths",
  name: "Graphs: shortest paths, MST & advanced",
  short: "Paths",
  color: "#b0703c",
  seen: 1,
  blurb: "Weighted graphs: cheapest routes, cheapest networks and maximum flow. Mostly templates, so the skill is in building the right graph.",
  spot: [
    "Edges have costs, times or capacities.",
    "\"Minimum total cost to connect everything\" is a spanning tree.",
    "Matching people to jobs is a flow."
  ],
  ideas: [
    [2,"Dijkstra from one source, with costs that are not negative."],
    [2,"Kruskal's algorithm: sort the edges and join with a DSU."],
    [3,"Floyd-Warshall for all pairs when n is at most about 500."],
    [3,"Add a state to the node: (city, coupon used or not)."],
    [4,"Bellman-Ford for negative costs and negative cycles."],
    [4,"Bipartite matching and maximum flow."],
    [4,"Euler tours: use every edge exactly once."]
  ],
  traps: [
    "Dijkstra with negative edges gives wrong answers.",
    "Skipping the \"is this entry outdated\" check makes Dijkstra slow.",
    "An infinity that overflows when you add to it. Use 4e18 with care, or 1e18."
  ],
  lessons: [
    ["Shortest Paths with Non-Negative Edge Weights","https://usaco.guide/gold/shortest-paths"],
    ["Minimum Spanning Trees","https://usaco.guide/gold/mst"],
    ["Maximum Flow","https://usaco.guide/adv/max-flow"],
    ["Eulerian Tours","https://usaco.guide/adv/eulerian-tours"],
    ["Shortest Paths with Negative Edge Weights","https://usaco.guide/adv/sp-neg"]
  ],
  videos: [
    ["Mansoura: Dijkstra","https://youtu.be/qH8DusU744o"],
    ["Mansoura: DSU and MST","https://youtu.be/PN917m2-64M"]
  ],
  code: [
    ["Dijkstra", String.raw`vector<ll> dijkstra(const vector<vector<pair<int,ll>>> &g, int s) {
    vector<ll> d(g.size(), LLONG_MAX);
    priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>> pq;
    d[s] = 0;
    pq.push({0, s});
    while (!pq.empty()) {
        auto [du, u] = pq.top(); pq.pop();
        if (du != d[u]) continue;            // outdated entry
        for (auto [v, w] : g[u])
            if (du + w < d[v]) {
                d[v] = du + w;
                pq.push({d[v], v});
            }
    }
    return d;   // LLONG_MAX = unreachable
}`],
    ["Minimum spanning tree", String.raw`struct Edge { ll w; int a, b; };

ll kruskal(int n, vector<Edge> e) {   // -1 if not connected
    vector<int> p(n);
    iota(p.begin(), p.end(), 0);
    function<int(int)> find = [&](int x) {
        return p[x] == x ? x : p[x] = find(p[x]);
    };
    sort(e.begin(), e.end(), [](const Edge &x, const Edge &y) { return x.w < y.w; });
    ll cost = 0;
    int used = 0;
    for (auto &x : e) {
        int a = find(x.a), b = find(x.b);
        if (a == b) continue;
        p[a] = b;
        cost += x.w;
        used++;
    }
    return used == n - 1 ? cost : -1;
}`]
  ]
},
{
  id: "trees",
  name: "Trees",
  short: "Trees",
  color: "#4c8c2b",
  seen: 3,
  blurb: "Connected graphs with no cycles. There is exactly one path between any two nodes, and that makes hard graph questions solvable.",
  spot: [
    "n nodes and n - 1 edges, all connected.",
    "A hierarchy: bosses, folders, families.",
    "Questions about paths or subtrees."
  ],
  ideas: [
    [2,"One DFS for depth, parent and subtree size."],
    [2,"Diameter with two BFS runs, or one DFS."],
    [3,"DP on trees: solve the children, then combine."],
    [3,"Rerooting: get the answer for every root in O(n)."],
    [3,"Binary lifting for the k-th ancestor and the lowest common ancestor."],
    [4,"Euler tour: a subtree becomes a range, so use a Fenwick tree."],
    [4,"Small-to-large merging of sets."]
  ],
  traps: [
    "Visiting the parent again. Pass it down, or check it.",
    "A path of 10^6 nodes can break a recursive DFS.",
    "Combining children in DP before you copy the old values."
  ],
  lessons: [
    ["Introduction to Tree Algorithms","https://usaco.guide/silver/intro-tree"],
    ["Tree Diameter","https://usaco.guide/gold/tree-diameter"],
    ["DP on Trees - Introduction","https://usaco.guide/gold/dp-trees"],
    ["DP on Trees - Solving For All Roots","https://usaco.guide/gold/all-roots"],
    ["Euler Tour Technique","https://usaco.guide/gold/tree-euler"],
    ["LCA with Euler Tour","https://usaco.guide/gold/lca-euler"],
    ["Binary Jumping","https://usaco.guide/plat/binary-jump"],
    ["Small-To-Large Merging","https://usaco.guide/plat/merging"]
  ],
  videos: [],
  code: [
    ["Lowest common ancestor", String.raw`struct LCA {
    int L = 1;
    vector<int> dep;
    vector<vector<int>> up;
    LCA(const vector<vector<int>> &g, int root = 0) {
        int n = g.size();
        while ((1 << L) < n) L++;
        dep.assign(n, 0);
        up.assign(L, vector<int>(n, root));
        vector<int> st = {root};              // no deep recursion
        while (!st.empty()) {
            int u = st.back(); st.pop_back();
            for (int v : g[u]) if (v != up[0][u]) {
                up[0][v] = u;
                dep[v] = dep[u] + 1;
                st.push_back(v);
            }
        }
        for (int k = 1; k < L; k++)
            for (int v = 0; v < n; v++) up[k][v] = up[k - 1][up[k - 1][v]];
    }
    int lca(int a, int b) const {
        if (dep[a] < dep[b]) swap(a, b);
        for (int k = L - 1; k >= 0; k--)
            if (dep[a] - (1 << k) >= dep[b]) a = up[k][a];
        if (a == b) return a;
        for (int k = L - 1; k >= 0; k--)
            if (up[k][a] != up[k][b]) a = up[k][a], b = up[k][b];
        return up[0][a];
    }
    int dist(int a, int b) const { return dep[a] + dep[b] - 2 * dep[lca(a, b)]; }
};`]
  ]
},
{
  id: "dp",
  name: "Dynamic programming",
  short: "DP",
  color: "#c2185b",
  seen: 8,
  blurb: "Solve each small problem once and reuse it. Decide what a state means in one sentence, and the code almost writes itself.",
  spot: [
    "Count the ways, or find the best value, over a series of choices.",
    "Brute force would solve the same smaller problem many times.",
    "n is around 5,000 (O(n^2)), or a sum is at most about 10^5."
  ],
  ideas: [
    [1,"Write down the state, the transition, the base case and the order."],
    [2,"Knapsack: loop the sum downward so each item is used once."],
    [2,"Grid paths and sequences."],
    [3,"Longest increasing subsequence in O(n log n)."],
    [3,"Interval DP: solve short ranges first."],
    [4,"Bitmask DP when n is at most 20."],
    [4,"Digit DP: count numbers up to N with a property."],
    [5,"DP sped up with a segment tree or a convex hull."]
  ],
  traps: [
    "Coin order: with coins in the outer loop you count sets, with sums in the outer loop you count sequences.",
    "Memory: 10^4 × 10^4 ints is 400 MB. Keep only the last row.",
    "Starting a minimum DP from 0, not from infinity."
  ],
  lessons: [
    ["Introduction to DP","https://usaco.guide/gold/intro-dp"],
    ["Knapsack DP","https://usaco.guide/gold/knapsack"],
    ["Paths on Grids","https://usaco.guide/gold/paths-grids"],
    ["Longest Increasing Subsequence","https://usaco.guide/gold/lis"],
    ["Bitmask DP","https://usaco.guide/gold/dp-bitmasks"],
    ["Range DP","https://usaco.guide/gold/dp-ranges"],
    ["Digit DP","https://usaco.guide/gold/digit-dp"]
  ],
  videos: [
    ["Mansoura: dynamic programming","https://www.youtube.com/watch?v=kYk8oRPZgD8"],
    ["Mansoura: DP on ranges","https://www.youtube.com/watch?v=ScrEc5-dypw"],
    ["Mansoura: masks and digits","https://www.youtube.com/watch?v=rAsQ1_P7BCw"],
    ["Mansoura: iterative DP","https://www.youtube.com/watch?v=MGR6UuiRLO8"]
  ],
  code: [
    ["0/1 knapsack", String.raw`// best[s] = most value with total weight at most s
ll knapsack(const vector<int> &w, const vector<int> &v, int cap) {
    vector<ll> best(cap + 1, 0);
    for (size_t i = 0; i < w.size(); i++)
        for (int s = cap; s >= w[i]; s--)     // downward: each item once
            best[s] = max(best[s], best[s - w[i]] + v[i]);
    return best[cap];
}`],
    ["Longest increasing subsequence", String.raw`// tail[k] = smallest end of an increasing subsequence of length k + 1
int lis(const vector<int> &a) {
    vector<int> tail;
    for (int x : a) {
        auto it = lower_bound(tail.begin(), tail.end(), x);
        if (it == tail.end()) tail.push_back(x);
        else *it = x;
    }
    return tail.size();
}`]
  ]
},
{
  id: "ranges",
  name: "Data structures & range queries",
  short: "Ranges",
  color: "#5b6b8c",
  seen: 5,
  blurb: "Structures that answer range questions while the data changes. You will reuse the same three or four of them all year.",
  spot: [
    "Up to 2 × 10^5 queries that mix updates and range questions.",
    "\"Next greater element\" or \"nearest smaller value\".",
    "Your solution is right but O(n^2), and the slow part is a range sum or minimum."
  ],
  ideas: [
    [2,"Monotonic stack for the nearest smaller or larger value."],
    [3,"Sparse table: range minimum in O(1) when nothing changes."],
    [3,"Fenwick tree: point updates and prefix sums in 10 lines."],
    [3,"Segment tree for any operation you can combine."],
    [4,"Lazy propagation for range updates."],
    [4,"Sort queries offline and sweep."],
    [5,"Square root decomposition and Mo's algorithm."]
  ],
  traps: [
    "A Fenwick tree starts at index 1. Index 0 loops forever in an update.",
    "Combining children in the wrong order when the operation is not symmetric.",
    "Writing a segment tree where a prefix sum is enough."
  ],
  lessons: [
    ["Stacks","https://usaco.guide/gold/stacks"],
    ["Point Update Range Sum","https://usaco.guide/gold/PURS"],
    ["More Applications of Segment Tree","https://usaco.guide/plat/segtree-ext"],
    ["Range Update Range Query","https://usaco.guide/plat/RURQ"],
    ["Range Queries with Sweep Line","https://usaco.guide/plat/range-sweep"],
    ["Square Root Decomposition","https://usaco.guide/plat/sqrt"]
  ],
  videos: [
    ["Mansoura: segment tree","https://youtu.be/d1haTFvOiCw"]
  ],
  code: [
    ["Fenwick tree", String.raw`struct Fenwick {
    vector<ll> t;
    Fenwick(int n) : t(n + 1) {}
    void add(int i, ll x) {              // i is 0-based
        for (i++; i < (int)t.size(); i += i & -i) t[i] += x;
    }
    ll sum(int r) const {                // sum of [0, r)
        ll s = 0;
        for (; r > 0; r -= r & -r) s += t[r];
        return s;
    }
    ll sum(int l, int r) const { return sum(r) - sum(l); }   // [l, r)
};`],
    ["Segment tree (minimum)", String.raw`struct SegTree {
    int n;
    vector<ll> t;
    static ll merge(ll a, ll b) { return min(a, b); }   // change these
    static constexpr ll ID = LLONG_MAX;                  // two lines
    SegTree(int n) : n(n), t(2 * n, ID) {}
    void set(int i, ll x) {
        for (t[i += n] = x; i > 1; ) {
            i /= 2;
            t[i] = merge(t[2 * i], t[2 * i + 1]);
        }
    }
    ll query(int l, int r) const {       // [l, r)
        ll a = ID, b = ID;
        for (l += n, r += n; l < r; l /= 2, r /= 2) {
            if (l & 1) a = merge(a, t[l++]);
            if (r & 1) b = merge(t[--r], b);
        }
        return merge(a, b);
    }
};`]
  ]
},
{
  id: "strings",
  name: "Strings",
  short: "Strings",
  color: "#d4a017",
  seen: 3,
  blurb: "Matching, repeating and comparing text without checking every position twice.",
  spot: [
    "Find a pattern inside a long text (10^5 letters or more).",
    "Borders, periods, rotations or palindromes.",
    "Many words that share prefixes."
  ],
  ideas: [
    [1,"string, substr, and counting letters in an array of 26."],
    [3,"Prefix function (KMP) and Z function: matching in O(n)."],
    [3,"Rolling hash: compare two substrings in O(1)."],
    [4,"Trie for a dictionary of words."],
    [4,"Manacher's algorithm, or hash and binary search, for palindromes."],
    [5,"Suffix array for distinct substrings and repeats."]
  ],
  traps: [
    "s = s + c copies the whole string. Use s += c.",
    "A fixed hash modulus can be hacked. Pick a random base.",
    "substr takes a position and a length, not two positions."
  ],
  lessons: [
    ["Hashing","https://usaco.guide/gold/hashing"],
    ["String Searching","https://usaco.guide/adv/string-search"],
    ["String Suffix Structures","https://usaco.guide/adv/string-suffix"]
  ],
  videos: [],
  code: [
    ["Prefix function (KMP)", String.raw`// p[i] = longest proper border of s[0..i]
vector<int> prefixFunction(const string &s) {
    vector<int> p(s.size());
    for (int i = 1; i < (int)s.size(); i++) {
        int k = p[i - 1];
        while (k > 0 && s[i] != s[k]) k = p[k - 1];
        p[i] = k + (s[i] == s[k]);
    }
    return p;
}

int occurrences(const string &text, const string &pat) {
    int c = 0;
    for (int x : prefixFunction(pat + '#' + text)) c += x == (int)pat.size();
    return c;
}`],
    ["Rolling hash", String.raw`struct Hash {
    static constexpr ll M = (1LL << 61) - 1;
    static ll mul(ll a, ll b) { return (__int128)a * b % M; }
    static ll base() {
        static ll b = 1000 + mt19937_64(chrono::steady_clock::now()
            .time_since_epoch().count())() % 1000000000;
        return b;
    }
    vector<ll> h, p;
    Hash(const string &s) : h(s.size() + 1), p(s.size() + 1, 1) {
        for (size_t i = 0; i < s.size(); i++) {
            h[i + 1] = (mul(h[i], base()) + s[i]) % M;
            p[i + 1] = mul(p[i], base());
        }
    }
    ll get(int l, int r) const {        // hash of [l, r)
        return (h[r] - mul(h[l], p[r - l]) + M) % M;
    }
};`]
  ]
},
{
  id: "geometry",
  name: "Geometry",
  short: "Geometry",
  color: "#8f98a3",
  seen: 3,
  blurb: "Points, lines and polygons, with whole numbers for as long as you can. One function, the cross product, does most of the work.",
  spot: [
    "Coordinates in the input.",
    "Areas, distances, or points inside a shape.",
    "Rectangles that overlap: often a sweep line."
  ],
  ideas: [
    [1,"Compare squared distances and stay in integers."],
    [2,"Cross product: is the turn left, right or straight?"],
    [2,"Shoelace formula for the area of a polygon."],
    [3,"Segment intersection, with the collinear cases."],
    [4,"Convex hull in O(n log n)."],
    [4,"Point in polygon, and lattice points with Pick’s theorem."],
    [5,"Sweep line for intersections and areas."]
  ],
  traps: [
    "Comparing doubles with ==. Use a small eps, or integers.",
    "Cross products of 10^9 coordinates come close to the long long limit.",
    "Forgetting vertical lines and points on the edge."
  ],
  lessons: [
    ["Rectangle Geometry","https://usaco.guide/bronze/rect-geo"],
    ["Geometry Primitives","https://usaco.guide/plat/geo-pri"],
    ["Convex Hull","https://usaco.guide/plat/convex-hull"],
    ["Sweep Line","https://usaco.guide/plat/sweep-line"]
  ],
  videos: [],
  code: [
    ["Cross product and convex hull", String.raw`struct Pt {
    ll x, y;
    bool operator<(const Pt &o) const { return tie(x, y) < tie(o.x, o.y); }
};

// > 0: c is left of a->b, < 0: right, 0: on the line
ll cross(Pt a, Pt b, Pt c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

vector<Pt> hull(vector<Pt> p) {          // counterclockwise, no repeats
    sort(p.begin(), p.end());
    if (p.size() < 3) return p;
    vector<Pt> h;
    for (int pass = 0; pass < 2; pass++) {
        size_t start = h.size();
        for (Pt q : p) {
            while (h.size() >= start + 2 &&
                   cross(h[h.size() - 2], h.back(), q) <= 0) h.pop_back();
            h.push_back(q);
        }
        h.pop_back();
        reverse(p.begin(), p.end());
    }
    return h;
}`],
    ["Polygon area (doubled)", String.raw`ll twiceArea(const vector<pair<ll,ll>> &p) {
    ll s = 0;
    for (size_t i = 0; i < p.size(); i++) {
        auto [x1, y1] = p[i];
        auto [x2, y2] = p[(i + 1) % p.size()];
        s += x1 * y2 - x2 * y1;
    }
    return llabs(s);
}`]
  ]
}
];

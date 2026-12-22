// Reference bodies for instant rounds. These are exercised with all three
// language drivers in CI, independently of the live AI and compiler services.
type Reference = { time: string; space: string; java: string; cpp: string };
export const references: Record<string, Reference> = {
  totalSteps: {
    time: "O(n)",
    space: "O(1)",
    java: `int sum = 0;
        for (int x : steps) sum += x;
        return sum;`,
    cpp: `return accumulate(steps.begin(), steps.end(), 0);`,
  },
  binarySearch: {
    time: "O(log n)",
    space: "O(1)",
    java: `int l = 0, r = nums.length - 1;
        while (l <= r) {
            int m = l + (r-l)/2;
            if (nums[m] == target) return m;
            if (nums[m] < target) l = m + 1;
            else r = m - 1;
        }
        return -1;`,
    cpp: `auto i = lower_bound(nums.begin(), nums.end(), target);
    return i != nums.end() && *i == target ? int(i - nums.begin()) : -1;`,
  },
  twoSum: {
    time: "O(n) expected",
    space: "O(n)",
    java: `Map<Integer,Integer> first = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            Integer j = first.get(target - nums[i]);
            if (j != null) return new int[]{j, i};
            first.putIfAbsent(nums[i], i);
        }
        return new int[0];`,
    cpp: `unordered_map<int,int> first;
    for (int i = 0; i < (int)nums.size(); ++i) {
        auto j = first.find(target - nums[i]);
        if (j != first.end()) return {j->second, i};
        first.emplace(nums[i], i);
    }
    return {};`,
  },
  validBrackets: {
    time: "O(n)",
    space: "O(n)",
    java: `Deque<Character> s = new ArrayDeque<>();
        for (char c : text.toCharArray()) {
            int i = "([{".indexOf(c);
            if (i >= 0) s.push(")]}".charAt(i));
            else if (s.isEmpty() || s.pop() != c) return false;
        }
        return s.isEmpty();`,
    cpp: `string s;
    for (char c : text) {
        auto i = string("([{").find(c);
        if (i != string::npos) s.push_back(")]}"[i]);
        else if (s.empty() || s.back() != c) return false;
        else s.pop_back();
    }
    return s.empty();`,
  },
  climbingStairs: {
    time: "O(n)",
    space: "O(1)",
    java: `int a = 1, b = 1;
        while (n-- > 0) {
            int next = a + b;
            a = b;
            b = next;
        }
        return a;`,
    cpp: `int a = 1, b = 1;
    while (n-- > 0) {
        int next = a + b;
        a = b;
        b = next;
    }
    return a;`,
  },
  bestFixedWindow: {
    time: "O(n)",
    space: "O(k) with Python slicing, O(1) otherwise",
    java: `int best = Integer.MIN_VALUE, sum = 0;
        for (int i = 0; i < nums.length; ++i) {
            sum += nums[i];
            if (i >= k) sum -= nums[i-k];
            if (i >= k-1) best = Math.max(best, sum);
        }
        return best;`,
    cpp: `int sum = accumulate(nums.begin(), nums.begin() + k, 0), best = sum;
    for (int i = k; i < (int)nums.size(); ++i) {
        sum += nums[i] - nums[i-k];
        best = max(best, sum);
    }
    return best;`,
  },
  subarraySumCount: {
    time: "O(n) expected",
    space: "O(n)",
    java: `Map<Integer,Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            count += freq.getOrDefault(sum - k, 0);
            freq.merge(sum, 1, Integer::sum);
        }
        return count;`,
    cpp: `unordered_map<int,int> freq{{0,1}};
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        count += freq[sum - k];
        ++freq[sum];
    }
    return count;`,
  },
  longestUniqueSubstring: {
    time: "O(n) expected",
    space: "O(distinct characters)",
    java: `Map<Character,Integer> last = new HashMap<>();
        int left = 0, best = 0;
        for (int i = 0; i < text.length(); i++) {
            Integer j = last.put(text.charAt(i), i);
            if (j != null) left = Math.max(left, j + 1);
            best = Math.max(best, i - left + 1);
        }
        return best;`,
    cpp: `unordered_map<char,int> next;
    int left = 0, best = 0;
    for (int i = 0; i < (int)text.size(); ++i) {
        left = max(left, next[text[i]]);
        next[text[i]] = i + 1;
        best = max(best, i - left + 1);
    }
    return best;`,
  },
  coinChange: {
    time: "O(amount × coins)",
    space: "O(amount)",
    java: `int[] dp = new int[amount+1];
        Arrays.fill(dp, amount+1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++)
            for (int x : coins)
                if (i >= x) dp[i] = Math.min(dp[i], dp[i-x]+1);
        return dp[amount] <= amount ? dp[amount] : -1;`,
    cpp: `vector<int> dp(amount+1, amount+1);
    dp[0] = 0;
    for (int i = 1; i <= amount; i++)
        for (int x : coins)
            if (i >= x) dp[i] = min(dp[i], dp[i-x]+1);
    return dp[amount] <= amount ? dp[amount] : -1;`,
  },
  unweightedDistances: {
    time: "O(V + E)",
    space: "O(V + E)",
    java: `List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] d = new int[n];
        Arrays.fill(d, -1);
        d[s] = 0;
        Queue<Integer> q = new ArrayDeque<>();
        q.add(s);
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v : adj.get(u)) if (d[v] < 0) {
                d[v] = d[u]+1;
                q.add(v);
            }
        }
        return d;`,
    cpp: `vector<vector<int>> adj(n);
    for (auto& e : edges) {
        adj[e[0]].push_back(e[1]);
        adj[e[1]].push_back(e[0]);
    }
    vector<int> d(n,-1);
    d[s] = 0;
    queue<int> q;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) if (d[v] < 0) {
            d[v] = d[u]+1;
            q.push(v);
        }
    }
    return d;`,
  },
  trappedWater: {
    time: "O(n)",
    space: "O(1)",
    java: `int l = 0, r = height.length-1, a = 0, b = 0, sum = 0;
        while (l <= r) {
            if (a <= b) {
                a = Math.max(a, height[l]);
                sum += a - height[l++];
            } else {
                b = Math.max(b, height[r]);
                sum += b - height[r--];
            }
        }
        return sum;`,
    cpp: `int l = 0, r = int(height.size())-1, a = 0, b = 0, sum = 0;
    while (l <= r) {
        if (a <= b) {
            a = max(a, height[l]);
            sum += a - height[l++];
        } else {
            b = max(b, height[r]);
            sum += b - height[r--];
        }
    }
    return sum;`,
  },
  increasingSubsequence: {
    time: "O(n log n)",
    space: "O(n)",
    java: `int[] tails = new int[nums.length];
        int n = 0;
        for (int x : nums) {
            int i = Arrays.binarySearch(tails, 0, n, x);
            if (i < 0) i = -i - 1;
            tails[i] = x;
            if (i == n) n++;
        }
        return n;`,
    cpp: `vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();`,
  },
  cycleEntrance: {
    time: "O(n)",
    space: "O(1)",
    java: `int a = head, b = head;
        while (b != -1 && links[b] != -1) {
            a = links[a];
            b = links[links[b]];
            if (a == b) {
                a = head;
                while (a != b) {
                    a = links[a];
                    b = links[b];
                }
                return a;
            }
        }
        return -1;`,
    cpp: `int a = head, b = head;
    while (b != -1 && links[b] != -1) {
        a = links[a];
        b = links[links[b]];
        if (a == b) {
            a = head;
            while (a != b) {
                a = links[a];
                b = links[b];
            }
            return a;
        }
    }
    return -1;`,
  },
  validatePreorder: {
    time: "O(n)",
    space: "O(n)",
    java: `Deque<Integer> stack = new ArrayDeque<>();
        int low = Integer.MIN_VALUE;
        for (int key : keys) {
            if (key < low) return false;
            while (!stack.isEmpty() && key > stack.peek()) low = stack.pop();
            stack.push(key);
        }
        return true;`,
    cpp: `stack<int> st;
    int low = INT_MIN;
    for (int key : keys) {
        if (key < low) return false;
        while (!st.empty() && key > st.top()) {
            low = st.top();
            st.pop();
        }
        st.push(key);
    }
    return true;`,
  },
  shortestQualifyingSum: {
    time: "O(n)",
    space: "O(n)",
    java: `Deque<Integer> q = new ArrayDeque<>();
        int n = nums.length, best = n+1;
        long[] prefix = new long[n+1];
        for (int i = 0; i <= n; i++) {
            if (i > 0) prefix[i] = prefix[i-1] + nums[i-1];
            while (!q.isEmpty() && prefix[i]-prefix[q.peekFirst()] >= k)
                best = Math.min(best, i-q.removeFirst());
            while (!q.isEmpty() && prefix[q.peekLast()] >= prefix[i]) q.removeLast();
            q.addLast(i);
        }
        return best > n ? -1 : best;`,
    cpp: `deque<pair<int,long long>> q;
    int n = nums.size(), best = n+1;
    long long sum = 0;
    for (int i = 0; i <= n; ++i) {
        if (i) sum += nums[i-1];
        while (!q.empty() && sum-q.front().second >= k) {
            best = min(best, i-q.front().first);
            q.pop_front();
        }
        while (!q.empty() && q.back().second >= sum) q.pop_back();
        q.emplace_back(i,sum);
    }
    return best > n ? -1 : best;`,
  },
  nestedEnvelopes: {
    time: "O(n log n)",
    space: "O(n)",
    java: `Arrays.sort(sizes, (a,b) -> a[0] == b[0]
            ? Integer.compare(b[1], a[1]) : Integer.compare(a[0], b[0]));
        int[] tails = new int[sizes.length];
        int n = 0;
        for (int[] row : sizes) {
            int i = Arrays.binarySearch(tails, 0, n, row[1]);
            if (i < 0) i = -i-1;
            tails[i] = row[1];
            if (i == n) n++;
        }
        return n;`,
    cpp: `sort(sizes.begin(), sizes.end(), [](const auto& a, const auto& b) {
        return a[0] == b[0] ? a[1] > b[1] : a[0] < b[0];
    });
    vector<int> tails;
    for (auto& row : sizes) {
        auto it = lower_bound(tails.begin(), tails.end(), row[1]);
        if (it == tails.end()) tails.push_back(row[1]);
        else *it = row[1];
    }
    return tails.size();`,
  },
};

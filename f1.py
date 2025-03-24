import requests
import sys

BASE_URL = "http://challenge-server.code-check.io/api/recursive/ask"

def askServer(n, seed):
    """
    Call the API with the provided seed and n.
    """
    response = requests.get(BASE_URL, params={"n": n, "seed": seed})
    
    if response.status_code != 200:
        raise Exception("API request failed.")
    
    return response.json()["result"]

memo = {}
def f(n, seed):
    """
    Recursive function using memoization for dynamic programming
    """
    if n in memo:
        return memo[n]

    if n == 0:
        memo[n] = 1
        return 1
    elif n == 2:
        memo[n] = 2
        return 2
    elif n % 2 == 0:
        memo[n] = f(n-1, seed) + f(n-2, seed) + f(n-3, seed) + f(n-4, seed)
        return memo[n]
    else:
        memo[n] = askServer(n, seed)
        return memo[n]

if _name_ == "_main_":
    # Check for the required number of arguments.
    if len(sys.argv) != 3:
        print("error! (arbitrary error messages)")
        sys.exit(1)

    seed = sys.argv[1]
    try:
        n = int(sys.argv[2])
        print(f(n, seed))
    except ValueError:
        print("error! (arbitrary error messages)")
        sys.exit(1)
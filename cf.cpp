#include <bits/stdc++.h>
using namespace std;

const int ARRAY_SIZE = 200; // Make it larger than 100 to accommodate large factorials

void multiply(int result[], int& result_size, int x) {
    int carry = 0;
    for (int i = 0; i < result_size; ++i) {
        int prod = result[i] * x + carry;
        result[i] = prod % 10; // Store the last digit of the product
        carry = prod / 10; // Update the carry
    }
    while (carry) {
        result[result_size] = carry % 10;
        carry = carry / 10;
        result_size++;
    }
}

void factorial(int n) {
    int result[ARRAY_SIZE] = {0};
    result[0] = 1;
    int result_size = 1;

    for (int i = 2; i <= n; ++i) {
        multiply(result, result_size, i);
    }

    cout << "Factorial of " << n << " is: ";
    for (int i = result_size - 1; i >= 0; --i) {
        cout << result[i];
    }
    cout << endl;
}

int main() {
    factorial(30); 
    return 0;
}
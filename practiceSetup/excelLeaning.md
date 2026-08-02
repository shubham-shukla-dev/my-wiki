Excel Notes

= a + b
= SUM(a,b,c,d….), = SUM(B1:B5)
= AVERAGE(a,b,c,d….), = AVERAGE(B1:B5)
= MEDIAN(C2: C9)
= PRODUCT(a,b,c,d….), = PRODUCT(B1:B5)
= VALUE(cell) -> converts text to number for that cell
=ROUND(number, num_digits)
    number: the value you want to round
    num_digits: how many decimal places to keep

INT rounds a number down to the next lower whole number. Its syntax is:
=INT(number)

TRUNC removes the decimal part of a number. Its syntax is:
=TRUNC(number, [num_digits])

For positive numbers, the results match. For negative numbers, they can differ. For example, INT turns -3.4 into -4, while TRUNC turns -3.4 into -3.

In Excel, there are two common counting functions:

= COUNT(C2: C8)
COUNT counts cells that contain numbers. 
= COUNTA(B2: B8)
COUNTA counts cells that are not empty (numbers, text, or anything else). 

=MAX(A2:A10)
=MIN(A2:A10)

= COUNTIF(C2:C8, "Electronics")

= PRODUCT(B5, 1 + $A$2) -> makes A2 value constant while dragging

= (B2 / $B$8)

= CONCATENATE(A1, " ", B1)

=PROPER(A2)

Use PROPER to convert text to standard title case.

=TRIM(C2)

Use TRIM to remove extra spaces from text while keeping single spaces between words.

= LEFT(A2, 3) -> how many characters to take from the left

= IF(A1 > 50, "Yes", "No") 

= IF(OR(AND(A2 >= 16,  A2 <= 29), (A2 > 55)), "Yes", "No")

= DATEDIF(start_date, end_date, unit)
= DATEDIF(C2, TODAY(), "Y") -> 29
Unit can be "D" for days, "M" for months, or "Y" for years.

= VLOOKUP($A$9, A2:C6,3,FALSE)
VLOOKUP needs four pieces: what to look up, where to look, which column to return, and check for an exact match.

= XLOOKUP($B$10, A2:A8, C2:C8)
lookup_value: the value you want to find (a product code, a name, an ID, etc.)
lookup_array: the column to search in
return_array: the column to return a value from


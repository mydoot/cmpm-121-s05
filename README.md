# CMPM 121 - Section 5 Assignment

**Code Refactoring Practice**

# Code Smells

### Divergent Change

I noticed that updating the buttons when there is new functionality would require to modify every single button function in order to have everything work as expected.

- Used **Extract Function** in order to consolidate butotn implementation into a single function for easy access.

### Duplicated Code

The implementation for the buttons all contained the same code with minor differences repeated the same time

- See **Divergent Change**. For specifics related to **Duplicated Code** , **Extract Function** helped remove the duplicated code and keeps the codebase clean

### Mysterious Name

Many variable names were not clear in what they referenced to and what they are supposed to do

- Used **Rename Variable**. Many of the original variable names were abstract names like `c`, and the button names were only two letters like `bI`. Renamed the variables to make it more clear on what they are and what they do.

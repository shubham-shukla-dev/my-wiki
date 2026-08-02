driver := g++-15
# driverFlags := -std=c++11 -Wall

# Define the default target
all: program

# Define the program target
program: $(basename $<).o
	# without flag
	$(driver) -o $@ $<

	# with flag
	# $(driver) $(driverFlags) -o $@ $<

# Define the rule to compile a .cpp file
%.o: %.cpp
	# without flag
	$(driver) -c -o $@ $<

	# with flag
	# $(driver) $(driverFlags) -c -o $@ $<

# Define a phony target to clean up the build artifacts
.PHONY: clean
clean:
	rm -f *.o program

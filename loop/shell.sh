#+begin__src sh
myfunc() {
mapfile -t lines < devices.txt
}
Capture the output
result=$(myfunc)
#+end__src

myfunc() {
    Fruits=('Apple' 'Banana' 'Orange')
    for ((i = 0; i < 10; i++)); do
	Fruits=("${Fruits[@]}" $i)    # Push
	Fruits+=($i)                  # Also push
    done
    echo "${Fruits[@]@K}"
}

# result=$(myfunc)
echo "$(myfunc)"
for file in *.log; do
    echo "Processing $file"

    for item in {0..9}; do
	# commands using "$item"
    done

    for Y in {A..Z}; do
	echo "Color: $color"
    done

    for file in *.log; do
	echo "Processing $file"
    done
done

max=5

for i in 1 2 3 4 5; do
    if [ "$i" -eq 2 ]; then continue; fi
    if [ "$i" -eq 4 ]; then break; fi
    echo "$i"
    for ((i = 1; i <= max; i++)); do
	echo "Count: $i"
    done
    for i in {1..5}; do
	echo "Attempt $i"
    done
    for f in *.txt; do cp "$f" "$f.bak"; done
done

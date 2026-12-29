proc checkLength {city} {
    set city "Košice"
    set bytes [encoding convertto utf-8 $city]

    puts "characters:  [string length $city]"
    puts "utf-8 bytes: [string length $bytes]"
    puts "decodes back: [expr {[encoding convertfrom utf-8 $bytes] eq $city}]"
}

puts "$checkLength("hello")"

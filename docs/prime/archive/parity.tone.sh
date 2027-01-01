#!/bin/sh
set -eu

SAMPLE_RATE=44100
FREQ=440
SECONDS_LEN=2
AMP=16383          # ~0.5 of 32767 (integer only)
SEED=60            # matches static volatile uint32_t SEED = 60

TOTAL_SAMPLES=$((SAMPLE_RATE * SECONDS_LEN))
DATA_SIZE=$((TOTAL_SAMPLES * 2))
RIFF_SIZE=$((36 + DATA_SIZE))

put16() {
    v=$1
    [ "$v" -lt 0 ] && v=$((v + 65536))
    printf "\\$(printf '%03o' $((v & 255)))\\$(printf '%03o' $(((v >> 8) & 255)))"
}

put32() {
    v=$1
    [ "$v" -lt 0 ] && v=$((v + 4294967296))
    printf "\\$(printf '%03o' $((v & 255)))\\$(printf '%03o' $(((v >> 8) & 255)))\\$(printf '%03o' $(((v >> 16) & 255)))\\$(printf '%03o' $(((v >> 24) & 255)))"
}

parity3() {
    a=$1
    printf '%d' $(((a ^ (a >> 1) ^ (a >> 2)) & 1))
}

# Precompute one 8-step octet byte (0x69 when SEED=60) and its signed 16-bit bytes
octet=0
pos_bytes=$(put16 "$AMP")
neg_bytes=$(put16 $((-AMP)))
i=0
while [ "$i" -lt 8 ]; do
    bit=$(parity3 $(((SEED ^ i) & 7)))
    octet=$((octet | (bit << i)))
    i=$((i + 1))
done

{
    printf 'RIFF'; put32 "$RIFF_SIZE"; printf 'WAVE'
    printf 'fmt '; put32 16;           put16 1
    put16 1;       put32 "$SAMPLE_RATE"; put32 $((SAMPLE_RATE * 2))
    put16 2;       put16 16
    printf 'data'; put32 "$DATA_SIZE"

    # Integer phase accumulator: 8 parity steps per wave period (FREQ * 8)
    phase=0
    step=$((FREQ * 8))
    n=0
    while [ "$n" -lt "$TOTAL_SAMPLES" ]; do
        idx=$((phase / SAMPLE_RATE))
        if [ $(((octet >> idx) & 1)) -eq 1 ]; then
            printf '%s' "$pos_bytes"
        else
            printf '%s' "$neg_bytes"
        fi
        phase=$((phase + step))
        while [ "$phase" -ge $((SAMPLE_RATE * 8)) ]; do
            phase=$((phase - SAMPLE_RATE * 8))
        done
        n=$((n + 1))
    done
} > tone.wav

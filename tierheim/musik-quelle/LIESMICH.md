# Musik fürs Tierheim (Quelle)

Die Stücke werden aus Aufnahmen echter Instrumente gerechnet (tonejs-instruments von Nicholas Brosowsky, Samples CC BY 3.0).

1. Samples holen: `git clone --depth 1 --filter=blob:none --sparse https://github.com/nbrosowsky/tonejs-instruments.git ti` und `git sparse-checkout set samples/piano samples/harp samples/cello samples/flute samples/guitar-nylon samples/violin samples/clarinet` (Ordner `ti` neben render.py).
2. `pip install numpy scipy`, ffmpeg nötig.
3. `python3 tracks2.py out2` rendert alle 7 Stücke als MP3 (oder `python3 tracks2.py out2 1 4` nur Stück 1 und 4).

Noch nicht im Spiel: Marvin wählt erst aus.

cd /tmp/w/art; export ART_OUT=/tmp/w/art/full; P=../bv/bin/python
(ART_S=28 $P layers.py 'floor-startile' 'floor-carpet' 'rug-*' 'ceil-*' 'win-*' 'cur-*' 'shelf-*' 'light-*' > full/log2.txt 2>&1) &
(ART_S=40 $P items.py 0/1 '*' > full/log3.txt 2>&1) &
(ART_S=36 $P layers.py 'sky-*' > full/log4.txt 2>&1) &
wait

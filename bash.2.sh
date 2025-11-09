for i in $(seq 46 55); do
  dir="Ejercicio $i"
  mkdir -p "$dir"

  cat > "$dir/ejercicio_$i.html" <<EOF
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <script src="ejercicio_$i.js"></script>
</body>
</html>
EOF

  echo "console.log('Ejercicio $i');" > "$dir/ejercicio_$i.js"
done

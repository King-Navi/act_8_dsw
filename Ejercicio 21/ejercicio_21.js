Inicio

    esFP ← FALSO
    edad ← 0

    Introducir "¿El alumno es de FP? (si/no): ", esFP_txt
    Introducir "Edad del alumno: ", edad

    si (esFP_txt == "si") entonces
        si (edad > 18) entonces
            Escribir "Bienvenid@"
            Escribir "Tiene acceso al portal web"
        sino
            Escribir "NO tiene acceso al portal web"
        fin si
    sino
        Escribir "NO tiene acceso al portal web"
    fin si

Fin

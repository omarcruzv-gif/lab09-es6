# Laboratorio 09 — JavaScript Moderno ES6+

## Ejecución
Abrir `Tarea/index.html` con Live Server. Los resultados se muestran en la página y en la consola del navegador.

## Respuestas

**a) Diferencia entre var, let y const**  
`var` tiene ámbito de función y permite redeclarar variables. `let` tiene ámbito de bloque y permite reasignarlas. `const` tiene ámbito de bloque y no permite reasignar el identificador. Se recomienda usar `const` por defecto porque expresa que el valor no se reasignará; se usa `let` cuando sí debe cambiar.

**b) Diferencia entre spread y rest**  
Spread (`...`) expande elementos de arreglos u objetos. Rest (`...`) agrupa valores en un arreglo, por ejemplo al recibir parámetros. El contexto indica cuál se está usando.

**c) Exportación nombrada y por defecto**  
Una exportación nombrada se importa entre llaves y puede haber varias por módulo. La exportación por defecto es una por módulo y se importa sin llaves. Los módulos requieren un servidor HTTP por las reglas de seguridad del navegador; por eso se ejecutan con Live Server y no abriendo el HTML con doble clic.

![Captura de la tarea](../resultado-tarea.png)git add .\Tarea\js\README.md
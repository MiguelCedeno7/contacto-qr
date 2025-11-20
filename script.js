document.getElementById("formContacto").addEventListener("submit", function(e) {
    e.preventDefault();

    // Obtener datos
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let telefono = document.getElementById("telefono").value;
    let email = document.getElementById("email").value;
    let empresa = document.getElementById("empresa").value;

    // Crear vCard (compatible teléfonos)
    let vCard = `
BEGIN:VCARD
VERSION:3.0
N:${apellido};${nombre}
FN:${nombre} ${apellido}
ORG:${empresa}
TEL;TYPE=CELL:${telefono}
EMAIL:${email}
END:VCARD
`;

    // Limpiar QR anterior
    document.getElementById("qr").innerHTML = "";

    // Generar código QR
    new QRCode(document.getElementById("qr"), {
        text: vCard,
        width: 256,
        height: 256
    });
});

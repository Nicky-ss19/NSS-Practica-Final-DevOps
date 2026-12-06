// La función principal de mi app: recibe un nombre y devuelve un saludo
// Esta es la parte que revisa la prueba unitaria

function saludar(nombre) {
  // Si no me mandan nada, lo convierto en texto vacío y le quito los espacios de los lados
  const limpio = String(nombre ?? '').trim();

  // Si no escribieron ningún nombre, saludo al mundo
  if (limpio === '') {
    return '¡Hola Mundo!';
  }

  // Corto el nombre a 30 letras, por si alguien escribe un testamento
  const corto = limpio.slice(0, 30);

  // Pongo la primera letra en mayúscula, así "nicky" queda "Nicky"
  const bonito = corto.charAt(0).toUpperCase() + corto.slice(1);

  return `¡Hola, ${bonito}! Bienvenida a mi app DevOps`;
}

module.exports = { saludar };
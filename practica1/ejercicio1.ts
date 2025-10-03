function sumaRecursiva(arr: number[]): number {
  if(arr.length===0){
    return 0;
  }
  return arr[0] + sumaRecursiva(arr.slice(1))
}
 
// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5];
const resultadoSuma = sumaRecursiva(numeros);
console.log(`La suma recursiva es: ${resultadoSuma}`); // Debería imprimir 15
// ===============================
// FUNCIÓN SUMA (VERSIÓN FINAL)
// ===============================
const suma = (...nums) => {
  if (nums.length === 0) return 0;

  if (!nums.every(num => typeof num === 'number')) return null;

  return nums.reduce((acumulador, elementoActual) => acumulador + elementoActual);
};

// ===============================
// CONTADORES
// ===============================
let passedTests = 0;
let failedTests = 0;
let totalTests = 4;

// ===============================
// TEST 1
// ===============================
console.log("Test 1: La función debe retornar null si algún parámetro no es numérico");

let testResult1 = suma("2", 2);

if (testResult1 === null) {
  console.log("Test 1: ✅ Success");
  passedTests++;
} else {
  console.log(`Test 1: ❌ Failed. Received ${testResult1} but expected null`);
  failedTests++;
}

// ===============================
// TEST 2
// ===============================
console.log("\nTest 2: La función debe retornar 0 si no se pasó ningún parámetro");

let testResult2 = suma();

if (testResult2 === 0) {
  console.log("Test 2: ✅ Success");
  passedTests++;
} else {
  console.log(`Test 2: ❌ Failed. Received ${testResult2} but expected 0`);
  failedTests++;
}

// ===============================
// TEST 3
// ===============================
console.log("\nTest 3: La función debe poder realizar la suma correctamente");

let testResult3 = suma(1, 2);

if (testResult3 === 3) {
  console.log("Test 3: ✅ Success");
  passedTests++;
} else {
  console.log(`Test 3: ❌ Failed. Received ${testResult3} but expected 3`);
  failedTests++;
}

// ===============================
// TEST 4
// ===============================
console.log("\nTest 4: La función debe poder sumar cualquier cantidad de números");

let testResult4 = suma(1, 2, 3, 4, 5);

if (testResult4 === 15) {
  console.log("Test 4: ✅ Success");
  passedTests++;
} else {
  console.log(`Test 4: ❌ Failed. Received ${testResult4} but expected 15`);
  failedTests++;
}

// ===============================
// RESUMEN FINAL
// ===============================
console.log("\n-----------------------------");
console.log("✅ Passed Tests:", passedTests);
console.log("❌ Failed Tests:", failedTests);
console.log("Total Tests:", totalTests);

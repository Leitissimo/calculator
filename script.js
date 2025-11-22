const visor = document.getElementById("visor");

function insert(num) {
    visor.value += num
}

function limpa() {
    visor.value = ""
}

function calcular() {
   try { visor.value = eval(visor.value)
   } catch {
    visor.value = "ERROR"
   }
}

visor.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calcular()
    }
})
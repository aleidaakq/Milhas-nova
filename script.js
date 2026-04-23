// 1. Referências aos elementos (Obrigatório estarem no topo)
const nomeEl = document.getElementById('nome');
const milhasEl = document.getElementById('milhas');
const valorEl = document.getElementById('valor');
const nomePromo = document.getElementById('nomePromo');
const valorPromo = document.getElementById('valorPromo');
const promoSelect = document.getElementById('promoSelect');
const minBonusEl = document.getElementById('minBonus');
const origem = document.getElementById('origem');
const destino = document.getElementById('destino');
const taxaEl = document.getElementById('taxa');
const bonusEl = document.getElementById('bonus');
const resultado = document.getElementById('resultado');
const ranking = document.getElementById('ranking');

// 2. Dados (LocalStorage)
let dados = JSON.parse(localStorage.getItem('milhas')) || [];
let promocoes = JSON.parse(localStorage.getItem('promocoes')) || [];

// 3. Funções de Salvar
const salvar = () => localStorage.setItem('milhas', JSON.stringify(dados));
const salvarPromo = () => localStorage.setItem('promocoes', JSON.stringify(promocoes));

// 4. Lógica das Funções (Adicionar ao escopo global para o HTML encontrar)
window.add = function() {
    if(!nomeEl.value || !milhasEl.value || !valorEl.value) return alert("Preencha tudo");
    dados.push({ nome: nomeEl.value, milhas: +milhasEl.value, valor: +valorEl.value });
    salvar(); render();
    nomeEl.value = ''; milhasEl.value = ''; valorEl.value = '';
}

window.addPromo = function() {
    if(!nomePromo.value || !valorPromo.value) return alert("Preencha a promoção");
    promocoes.push({ nome: nomePromo.value, bonus: +valorPromo.value });
    salvarPromo(); render();
    nomePromo.value = ''; valorPromo.value = '';
}

window.aplicarPromo = function() {
    const p = promocoes[promoSelect.value];
    if(p) bonusEl.value = p.bonus;
}

window.converter = function() {
    const o = dados[origem.value];
    const d = dados[destino.value];
    const taxa = +taxaEl.value;
    const bonus = +bonusEl.value || 0;
    const minBonus = +minBonusEl.value || 0;

    if(!o || !d || !taxa) {
        resultado.innerText = "Selecione origem, destino e taxa.";
        return;
    }

    const convertido = o.milhas * taxa * (1 + bonus/100);
    const valorOrigem = (o.milhas/1000) * o.valor;
    const valorDestino = (convertido/1000) * d.valor;
    const ganho = valorDestino - valorOrigem;

    let msg = ganho > 0 ? "🔥 Vale a pena" : "⚠️ Não vale";
    if(bonus < minBonus) msg = "⛔ Bónus abaixo do ideal";

    resultado.innerText = `${o.nome} → ${d.nome}\n${convertido.toFixed(0)} milhas\nBónus: ${bonus}%\n€${valorDestino.toFixed(2)} (${ganho>=0?'+':''}${ganho.toFixed(2)}€)\n${msg}`;
}

// 5. Renderização (Atualiza os SELECTS)
function render() {
    // Limpar tudo antes de recriar
    origem.innerHTML = ''; 
    destino.innerHTML = ''; 
    promoSelect.innerHTML = '';
    ranking.innerHTML = '';

    dados.forEach((p, i) => {
        let opt1 = new Option(p.nome, i);
        let opt2 = new Option(p.nome, i);
        origem.add(opt1);
        destino.add(opt2);
        
        let li = document.createElement('li');
        li.textContent = `${p.nome}: €${p.valor}/1000 milhas`;
        ranking.appendChild(li);
    });

    promocoes.forEach((p, i) => {
        promoSelect.add(new Option(`${p.nome} (${p.bonus}%)`, i));
    });

    if(typeof drawChart === "function") drawChart();
}

// Inicializar
render();

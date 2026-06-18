const minhasImagens = [
    "assets/ronaldinho1.jpg",
    "assets/ronaldinho2.jpg",
    "assets/ronaldinho3.jpg" 
];

function processarImagem(img) {
    if (img.src.toLowerCase().includes('.png') && !img.dataset.trocada) {
        
        const caminhoSorteado = minhasImagens[Math.floor(Math.random() * minhasImagens.length)];
        img.src = chrome.runtime.getURL(caminhoSorteado);
        
        if (img.srcset) {
            img.srcset = "";
        }
        
        img.dataset.trocada = "true";
    }
}

document.querySelectorAll('img').forEach(processarImagem);

const vigia = new MutationObserver((mutations) => {
    for (let mutation of mutations) {
        for (let node of mutation.addedNodes) {
            
            if (node.nodeType === 1) {
                
                if (node.tagName === 'IMG') {
                    processarImagem(node);
                } 
                else {
                    node.querySelectorAll('img').forEach(processarImagem);
                }
            }
        }
    }
});

vigia.observe(document.body, {
    childList: true, 
    subtree: true
});
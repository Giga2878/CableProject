/**
 * Cable Check - Calcolo magnetotermico
 * Selezione della corrente nominale del magnetotermico
 */

function calcolaMagnetotermico(potenza, tensione, fasi = 1, cosPhi = 1) {
    if (potenza <= 0 || tensione <= 0) {
        return {
            errore: "Inserire valori validi"
        };
    }

    let corrente;

    if (fasi === 3) {
        corrente = potenza / (Math.sqrt(3) * tensione * cosPhi);
    } else {
        corrente = potenza / (tensione * cosPhi);
    }

    const taglie = [
        2, 4, 6, 10, 13, 16, 20, 25,
        32, 40, 50, 63, 80, 100, 125
    ];

    const magnetotermico = taglie.find(
        valore => valore >= corrente
    );

    return {
        correnteAssorbita: Number(corrente.toFixed(2)),
        magnetotermico: magnetotermico || null,
        unita: "A",
        messaggio: magnetotermico
            ? "Taglia nominale suggerita"
            : "Corrente superiore alle taglie disponibili"
    };
}

window.calcolaMagnetotermico = calcolaMagnetotermico;

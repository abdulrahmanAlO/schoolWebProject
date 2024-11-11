// place files you want to import through the `$lib` alias in this folder.
type lecturejson = {
    [key in string]: {
        "Thema":string,
        "Beispiel": string,
        "Uebungsaufgaben": string[],
        "Loesungen": string[],
        "Verweis": string,
        "Erklaerung"?: string,
        "Formel"?: string
    }
}
function getPrice() {
    let option = document.getElementById("Selector").value;
    let resultado = document.getElementById("price");
    let price = 0;

    switch (option) {
        case "Manzana":
            price = 1800;
            break;
        case "Naranja":
            price = 2800;
            break;
        case "Uva":
            price = 22000;
            break;
        case "Sandia":
            price = 3500;
            break;
        case "Pera":
            price = 2000;
            break;
        case "Tomate":
            price = 500;
            break;
        case "":
            price = 0;

    }

    resultado.textContent = price ;

}
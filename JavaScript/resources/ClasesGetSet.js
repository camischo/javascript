class Persona {
    // se indica un _ al inicio de la propiedad indicando que es una porpiedad privada
    _name;
    _age;
    _gender;
    _address;
    _phone;
    _email;

    constructor() {
    }

    get getName() {
        return this._name;
    }

    set setName(value) {
        this._name = value;
    }

    get getAge() {
        return this._age;
    }

    set setAge(value) {
        this._age = value;
    }

    get getGender() {
        return this._gender;
    }

    set setGender(value) {
        this._gender = value;
    }

    get getAddress() {
        return this._address;
    }

    set setAddress(value) {
        this._address = value;
    }

    get getPhone() {
        return this._phone;
    }

    set setPhone(value) {
        this._phone = value;
    }

    get getEmail() {
        return this._email;
    }

    set setEmail(value) {
        this._email = value;
    }


}

//crear un objeto, setiar valores y obtener valores
let persona = new Persona();

persona.setName = "Ihan";
persona.setAge = "20";
persona.setGender = "Masculino";
persona.setAddress = "Carrera 10 # 10-10";
persona.setPhone = "3123123123";
persona.setEmail = "persona@nose.com";

alert(persona.getName);
alert(persona.getPhone);
alert(persona.getEmail);
alert(persona.getAge);
alert(persona.getGender);
alert(persona.getAddress);

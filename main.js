// Clase abstracta Figura
class Figura {
  area = 0;
  perimetro = 0;
  constructor() {
    if (this.constructor === Figura) {
      //throw new Error("No se puede instanciar la clase abstracta Figura");
    }
  }
  getArea() {
    return "El área es: " + this.area;
  }
  getPerimetro() {
    return "El perímetro es: " + this.perimetro;
  }
  mostrarTipo() {
    return "Figura";
  }
  dibujar() {
    throw new Error("Método dibujar() debe ser implementado por la subclase");
  }
}

//let figura = new Figura();
//console.log(figura.getArea());
//console.log(figura.getPerimetro());

class Rectangulo extends Figura {
  constructor(b, h) {
    super();
    this.b = b;
    this.h = h;
  }

  getArea() {
    this.area = this.b * this.h;
    return "El área es: " + this.area;
  }

  getPerimetro() {
    this.perimetro = 2 * (this.b + this.h);
    return "El perímetro es: " + this.perimetro;
  }
  
  mostrarTipo() {
    return "Rectángulo";
  }
  dibujar() {
    return "Dibujando un rectángulo";
  }
}

//let r = new Rectangulo(2, 4);
//console.log(r.getArea());
//console.log(r.getPerimetro());
//console.log(r.mostrarTipo());

class Triangulo extends Figura {
  constructor(b, h) {
    super();
    this.b = b;
    this.h = h;
  }

  getArea() {
    this.area = (this.b * this.h) / 2;
    return "El área es: " + this.area.toFixed(2);
  }

  getPerimetro() {
    // Asumiendo un triángulo equilátero para simplificar
    this.perimetro = 3 * this.b;
    return "El perímetro es: " + this.perimetro.toFixed(2);
  }
  
  mostrarTipo() {
    return "Triángulo";
  }
   dibujar() {
    return "Dibujando un triangulo";
  }
} 

//let t = new Triangulo(3, 4);
//console.log(t.getArea());
//console.log(t.getPerimetro());
//console.log(t.mostrarTipo());

class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  getArea() {
    this.area = Math.PI * Math.pow(this.radio, 2);
    return "El área es: " + this.area.toFixed(2);
  }

  getPerimetro() {
    this.perimetro = 2 * Math.PI * this.radio;
    return "El perímetro es: " + this.perimetro.toFixed(2);
  }
  
  mostrarTipo() {
    return "Círculo";
  }
   dibujar() {
    return "Dibujando un circulo";
  }
}

//let c = new Circulo(3);
//console.log(c.getArea());
//console.log(c.getPerimetro());
//console.log(c.mostrarTipo());

const figuras = [
  new Rectangulo(3, 6),
  new Triangulo(3,4),
  new Circulo(5),
];
for (let f of figuras) {
  console.log(f.dibujar()); // Esto muestra el mensaje de dibujar
  f.mostrarTipo();
  console.log("Área:", f.getArea());
  console.log("Perímetro:", f.getPerimetro());
  console.log(f.mostrarTipo());
}

export class Patient
{
  id?: number;
  name?: string;
  age?: number;
  gender?: string;
  phone?: number;

  constructor(id?: number, name?: string, age?: number, gender?: string, phone?: number)
  {
    this.id = id;
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.phone = phone;
  }
}

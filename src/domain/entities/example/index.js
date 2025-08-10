export default class ExampleEntity {
  constructor(data) {
    this.data = data;
  }

  getData() {
    return this.data;
  }

  setData(newData) {
    this.data = newData;
  }
}
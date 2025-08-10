export default class ExampleService {
  constructor(exampleEntity) {
    this.exampleEntity = exampleEntity;
  }

  getData() {
    return this.exampleEntity.getData();
  }

  setData(newData) {
    this.exampleEntity.setData(newData);
  }
}
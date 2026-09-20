import { ProcessExampleData } from "./types";
import { ExampleModel } from "../schemas/example.schema";

export class ExampleService {
  static async processExample(): Promise<ProcessExampleData> {
    // Example DB operation
    // const docs = await ExampleModel.find();
    
    return {
      message: "Success",
      data: { key: "value" }
    };
  }
}

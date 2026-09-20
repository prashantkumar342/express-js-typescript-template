import { Request, Response } from "express";
import { ExampleService } from "../services/example.service";
import { GetExampleResponse } from "./types";

export class ExampleController {
  static async getExample(req: Request, res: Response) {
    try {
      const result: GetExampleResponse = await ExampleService.processExample();
      res.status(200).json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

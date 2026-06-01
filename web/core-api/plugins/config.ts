import FastifyPlugin from "fastify-plugin";
import typebox from "@sinclair/typebox";
import envSchema from "env-schema";

const { Type } = typebox;

const configSchema = Type.Object({
  PORT: Type.Number({ default: 3000 }),
  HOST: Type.String({ default: "0.0.0.0" }),
  CORS_ORIGIN: Type.String({ default: "http://localhost:5173" }),
  LOG_LEVEL: Type.String({ default: "info" }),
  DATABASE_URL: Type.Optional(Type.String()),
  DATABASE_HOST: Type.Optional(Type.String()),
  DATABASE_PORT: Type.Optional(Type.Number({ default: 5432 })),
  DATABASE_NAME: Type.Optional(Type.String()),
  DATABASE_USER: Type.Optional(Type.String()),
  DATABASE_PASSWORD: Type.Optional(Type.String()),
  DATABASE_SSL: Type.Optional(Type.String()),
});

export type Config = {
  PORT: number;
  HOST: string;
  CORS_ORIGIN: string;
  LOG_LEVEL: string;
  DATABASE_URL?: string;
  DATABASE_HOST?: string;
  DATABASE_PORT?: number;
  DATABASE_NAME?: string;
  DATABASE_USER?: string;
  DATABASE_PASSWORD?: string;
  DATABASE_SSL?: string;
};

declare module "fastify" {
  interface FastifyInstance {
    config: Config;
  }
}

const configPlugin = FastifyPlugin(
  async (app) => {
    const config = envSchema({
      schema: configSchema,
      dotenv: true,
    });

    app.decorate("config", config);
  },
  { name: "config" },
);

export default configPlugin;

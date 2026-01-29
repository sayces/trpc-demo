import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { z } from 'zod';
import cors from 'cors';

const t = initTRPC.create();

// Простое хранилище пользователей в памяти
const users: Array<{ id: number; name: string; email: string }> = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

const appRouter = t.router({
  hello: t.procedure.query(() => {
    return { message: 'Hello from tRPC!' };
  }),

  // ⭐ Добавьте эту процедуру
  getUsers: t.procedure.query(() => {
    return users;
  }),
  
  getUser: t.procedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => {
      const user = users.find(u => u.id === input.id);
      if (!user) throw new Error('User not found');
      return user;
    }),

  createUser: t.procedure
    .input(z.object({
      name: z.string().min(2),
      email: z.string().email()
    }))
    .mutation(({ input }) => {
      const newUser = {
        id: users.length + 1,
        ...input
      };
      users.push(newUser);
      return newUser;
    }),

  // ⭐ Добавьте также deleteUser если нужно
  deleteUser: t.procedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => {
      const index = users.findIndex(u => u.id === input.id);
      if (index === -1) throw new Error('User not found');
      users.splice(index, 1);
      return { success: true };
    }),
});

export type AppRouter = typeof appRouter;

const server = createHTTPServer({
  router: appRouter,
  middleware: cors(),
});

server.listen(3001);
console.log('🚀 Server running on http://localhost:3000');
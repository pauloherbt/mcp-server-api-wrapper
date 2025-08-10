import express from 'express';
import usersRouter from './infra/routes/users';

const app = express();

app.use('/users', usersRouter);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

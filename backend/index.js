import 'dotenv/config';
import { app } from './server.js';

const { PORT } = process.env;

app.listen(PORT, () => {
    console.log(`SERVIDOR TA RODANDO NA PORTA ${PORT}`)
});

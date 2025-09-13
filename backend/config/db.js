import {Pool} from 'pg';

export const pool =new Pool();


const query=(text,params)=>pool.query(text,params);

export default {query};
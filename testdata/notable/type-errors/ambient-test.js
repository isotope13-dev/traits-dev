import { C } from 'merged';
declare const x: string;
x as number; // ERROR
C.label as number; // ERROR
0 as string; // ERROR
x as boolean; // ERROR
C.label as boolean; // ERROR

import type { WebGL2RenderingContext as NodeWebGL2 } from '@onirenaud/node-webgl';
import './globals.d.ts';

const canvas = document.createElement('canvas');
const context: NodeWebGL2 | null = canvas.getContext('webgl2');
void context;

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildUrl } from './utm.mjs';
test('query and hash retained',()=>{const r=new URL(buildUrl('https://example.com/guide?lang=ru#top',{source:'newsletter',medium:'email',campaign:'december'}));assert.equal(r.searchParams.get('lang'),'ru');assert.equal(r.hash,'#top');assert.equal(r.searchParams.get('utm_source'),'newsletter')});
test('Cyrillic is encoded and decodes',()=>{const r=new URL(buildUrl('https://example.com/',{source:'почта'}));assert.equal(r.searchParams.get('utm_source'),'почта')});
test('existing UTM replaced',()=>{const r=new URL(buildUrl('https://example.com/?utm_source=old',{source:'new'}));assert.deepEqual(r.searchParams.getAll('utm_source'),['new'])});
test('invalid scheme rejected',()=>assert.throws(()=>buildUrl('javascript:alert(1)',{})));
test('affiliate parameters rejected',()=>assert.throws(()=>buildUrl('https://example.com/?erid=abc',{})));
test('password refused',()=>assert.throws(()=>buildUrl('https://username:secret@example.com/',{})));

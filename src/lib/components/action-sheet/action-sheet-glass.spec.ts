import { TestBed } from '@angular/core/testing';
import { compile } from 'sass';
import { HubActionSheet } from '../../services/action-sheet.service';

/**
 * The sheet panel floats over the page, so it follows the ds glass layer with a blur. Every value
 * carries an opaque fallback so it paints as before when the layer is off.
 */
describe('action sheet glass layer', () => {
	function rule(css: string, selector: string): string {
		return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
			.filter(([, sel]) =>
				sel
					.split(';')
					.pop()!
					.split(',')
					.some((s) => s.trim() === selector)
			)
			.map(([, , body]) => body)
			.join('\n');
	}

	const css = compile('projects/action-sheet/src/lib/components/action-sheet/action-sheet.component.scss').css;

	it('marks the sheet as a glass surface', () => {
		TestBed.configureTestingModule({});
		TestBed.inject(HubActionSheet).open({ buttons: [{ text: 'Copy link' }] });

		expect(document.querySelector('.hub-action-sheet__sheet')!.classList).toContain('hub-glass-surface');
		document.querySelectorAll('hub-action-sheet').forEach((el) => el.remove());
	});

	it('tints, blurs and rims the sheet with neutral fallbacks', () => {
		const declarations = rule(css, '.hub-action-sheet__sheet');

		expect(declarations).toContain('var(--hub-sys-glass-opacity, 100%)');
		expect(declarations).toContain('var(--hub-sys-glass-sheen, none)');
		expect(declarations).toContain('var(--hub-sys-glass-filter, none)');
		expect(declarations).toContain('var(--hub-sys-glass-rim');
	});
});

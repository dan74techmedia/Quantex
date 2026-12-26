import { LocalStore } from '../storage';

describe('LocalStore', () => {
    afterEach(() => {
        localStorage.removeItem('ui_store');
        jest.restoreAllMocks();
    });

    it('returns an empty object when a stored value contains malformed JSON', () => {
        localStorage.setItem('ui_store', '{malformed');
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

        expect(LocalStore.getObject('ui_store')).toEqual({});
        expect(warn).toHaveBeenCalledWith('[Storage] Ignoring malformed JSON for "ui_store".');
    });
});

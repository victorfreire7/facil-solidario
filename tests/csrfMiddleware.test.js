const csrfMiddleware = require('../src/middlewares/csrfMiddleware');

describe('csrfMiddleware', () => {
    let req, res, next;

    beforeEach(() => {
        req = { flash: jest.fn() };
        res = { redirect: jest.fn() };
        next = jest.fn();
    });

    test('bloqueia a requisicao quando o token csrf e invalido', () => {
        csrfMiddleware({ code: 'EBADCSRFTOKEN' }, req, res, next);

        expect(req.flash).toHaveBeenCalledWith('errorMessage', ['CSRF detectado.']);
        expect(res.redirect).toHaveBeenCalledWith('/');
        expect(next).not.toHaveBeenCalled();
    });

    test('repassa erros que nao sao de csrf', () => {
        const erro = { code: 'ECONNREFUSED' };

        csrfMiddleware(erro, req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.redirect).not.toHaveBeenCalled();
    });
});

const loginRequired = require('../src/middlewares/loginRequired');

describe('loginRequired', () => {
    let req, res, next;

    beforeEach(() => {
        req = { session: {}, flash: jest.fn() };
        res = { redirect: jest.fn() };
        next = jest.fn();
    });

    test('redireciona para a home quando nao existe usuario na sessao', () => {
        loginRequired(req, res, next);

        expect(res.redirect).toHaveBeenCalledWith('/');
        expect(next).not.toHaveBeenCalled();
    });

    test('registra mensagem de erro quando o acesso e negado', () => {
        loginRequired(req, res, next);

        expect(req.flash).toHaveBeenCalledWith('errorMessage', ['Login necessário!']);
    });

    test('segue o fluxo quando existe usuario na sessao', () => {
        req.session.user = { id_usuario: 'abc', email: 'teste@teste.com' };

        loginRequired(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.redirect).not.toHaveBeenCalled();
    });
});

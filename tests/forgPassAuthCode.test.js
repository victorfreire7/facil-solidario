const { authCode } = require('../src/middlewares/forgPassAuthCode');

describe('forgPassAuthCode', () => {
    let req, res, next;

    beforeEach(() => {
        req = { session: {} };
        res = { status: jest.fn().mockReturnThis(), render: jest.fn() };
        next = jest.fn();
    });

    test('retorna 404 quando o codigo de recuperacao nao foi gerado', () => {
        authCode(req, res, next);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.render).toHaveBeenCalledWith('404');
        expect(next).not.toHaveBeenCalled();
    });

    test('permite o acesso quando o codigo existe na sessao', () => {
        req.session.authCode = '123456';

        authCode(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.status).not.toHaveBeenCalled();
    });
});

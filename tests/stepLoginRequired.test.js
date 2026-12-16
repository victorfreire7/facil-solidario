const { first, second } = require('../src/middlewares/stepLoginRequired');

describe('stepLoginRequired', () => {
    let req, res, next;

    beforeEach(() => {
        req = { session: {} };
        res = { status: jest.fn().mockReturnThis(), render: jest.fn() };
        next = jest.fn();
    });

    test('retorna 404 quando a primeira etapa nao foi concluida', () => {
        first(req, res, next);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.render).toHaveBeenCalledWith('404');
        expect(next).not.toHaveBeenCalled();
    });

    test('libera a primeira etapa quando a sessao esta marcada', () => {
        req.session.firstStep = true;

        first(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.render).not.toHaveBeenCalled();
    });

    test('retorna 404 quando a segunda etapa nao foi concluida', () => {
        second(req, res, next);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(next).not.toHaveBeenCalled();
    });

    test('libera a segunda etapa quando a sessao esta marcada', () => {
        req.session.secondStep = true;

        second(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
    });
});

import carros from "../models/dados.js";



export const getCarrosById = (req, res) => {
    const id = parseInt(req.params.id);
    const carro = carros.find(b => b.id === id);


    if (!carro) {
        return res.status(404).json({
            message: "Carro não econtrado! 🚗❌"
        });
    }

    res.status(200).json(carro);
};

export const createCarro = (req, res) => {
    const { nome, modelo, ano, cor, qntdeVitorias } = req.body;

    if (!nome || !modelo || !ano ||!cor || qntdeVitorias === undefined) {
        return res.status(400).json({
            message: "Todos os campos são obrigatórios! 🚗"
        });
    }

    const novoCarro = {
        id: carros.length + 1,
        nome,
        modelo,
        ano,
        cor,
        qntdeVitorias
    };

    carros.push(novoCarro);

    res.status(201).json({
        message: "Novo carro adicionado com sucesso! 🚘🚙",
        carro: novoCarro
    });
};

export const update = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, modelo, ano, cor, qntdeVitorias } = req.body;

    const carroExiste = carros.find(carro => carro.id === id);

    if (!carroExiste) {
        return res.status(404).json({
        message: "Carro não encontrado! ❌🚘🚙"
        });
    }

    const carroAtualizado = {
        ...carroExiste,
        ...(nome && { nome }),
        ...(modelo && { modelo }),
        ...(ano && { ano }),
        ...(cor && { cor }),
        ...(qntdeVitorias !== undefined && { qntdeVitorias })
    };

    const index = carros.findIndex(carro => carro.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Carro não encontrado para atualizar!❌🚘"
        });
    }

    carros[index] = carroAtualizado;

    res.status(200).json({
        message: "Carro atualizado com sucesso! 🎉🎉",
        carro: carroAtualizado
    });

};

export const remove = (req, res) => {
    const id = parseInt(req.params.id);

    const index = carros.findIndex(carro => carro.id === id);

    if (index === -1) {
        return res.status(404).json({
        message: "Carro não encontrado para deletar! ❌🚘🚙"
        });
    }


    carros.splice(index, 1);

    res.status(200).json({
        message: "Carro removido com sucesso! 🚙💨"
    });
};

export const getAllCarros = (req, res) => {
    const { cor, modelo } = req.query;

    let carrosFiltrados = carros;

    if (cor) {
        carrosFiltrados = carrosFiltrados.filter(carro => carro.cor.toLowerCase() === cor.toLowerCase());
    }

    if (modelo) {
        carrosFiltrados = carrosFiltrados.filter(carro => carro.modelo.toLowerCase() === modelo.toLowerCase());
    }

    res.status(200).json({
        total: carrosFiltrados.length,
        carros: carrosFiltrados
    })
}


export const getCarroComMaisVitorias = (req, res) => {
    if (carros.length === 0) {
        return res.status(404).json({
            message: "Nenhum carro cadastrado!"
        });
    }

    const carroMaisVitorias = carros[0];

    for (let i = 1; i < carros.length; i++) {
        if (carros[i].qntdeVitorias > carroMaisVitorias.qntdeVitorias) {
            carroMaisVitorias = carros[i];
        }
    }

    res.status(200).json({
        message: "Carro com mais vitórias encontrado!",
        carro: carroMaisVitorias
    })
};





















import {journalists} from "../models/data.js";

export const getAllJournalists = (req, res) => {
    res.json(journalists);
};

export const getJournalistById = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const journalist = journalists.find(j => j.id === journalistId);
    if (!journalist) {
      return res.status(404).json({ error: "Journalist not found" });
    }
    res.json(journalist);
}

export const createNewJournalist = (req, res) => {
    const {name, email} = req.body;
    if( !name || !email) {
        return res.status(400).json({ error: "All fields are required" });
    }   
    const newJournalist = {
        id: journalists.length + 1,
        name,  
        email
    };
    journalists.push(newJournalist);
    res.status(201).json(newJournalist);
};

export const updateJournalist = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const journalist = journalists.find(j => j.id === journalistId);    
    if (!journalist) {
        return res.status(404).json({ error: "Journalist not found" });
    }

    const { name, email } = req.body;
    journalist.name = name || journalist.name;
    journalist.email = email || journalist.email;

    res.json(journalist);
};

export const deleteJournalist = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const journalistIndex = journalists.findIndex(j => j.id === journalistId);
    if (journalistIndex === -1) {
        return res.status(404).json({ error: "Journalist not found" });
    }
    journalists.splice(journalistIndex, 1);
    res.status(204).send();
};


export const getArticalsByJournalistId = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const journalist = journalists.find(j => j.id === journalistId);
    if (!journalist) {
      return res.status(404).json({ error: "Journalist not found" });
    }
    res.json(journalistArticals);
};

export const getJournalistWithArticals = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const journalist = journalists.find(j => j.id === journalistId);    
    if (!journalist) {
        return res.status(404).json({ error: "Journalist not found" });
    }
    res.json({ ...journalist, articals: journalistArticals });
};



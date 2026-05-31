import { articles } from "../models/data.js";

export const getAllArticals = (req, res) => {
  res.json(articles);
};  

export const getArticalById = (req, res) => {
    const articalId = parseInt(req.params.id);
    const artical = articles.find(a => a.id === articalId);
    if (!artical) {
      return res.status(404).json({ error: "Artical not found" });
    }
    res.json(artical);
}

export const createNewArtical = (req, res) => {
    const {title, content, journalisted, catagoryId} = req.body;
    if( !title || !content || !journalisted || !catagoryId) {
        return res.status(400).json({ error: "All fields are required" });
    }
    const newArtical = {
        id: articles.length + 1,
        title,  
        content,
        journalisted,
        catagoryId
    };
    articles.push(newArtical);
    res.status(201).json(newArtical);

}

export const updateArtical = (req, res) => {
    const articalId = parseInt(req.params.id);
    const artical = articles.find(a => a.id === articalId);

    if (!artical) {
        return res.status(404).json({ error: "Artical not found" });
    }

    const { title, content, journalisted, catagoryId } = req.body;

    artical.title = title || artical.title;
    artical.content = content || artical.content;
    artical.journalisted = journalisted || artical.journalisted;
    artical.catagoryId = catagoryId || artical.catagoryId;

    res.json(artical);
};

export const deleteArtical = (req, res) => {
    const articalId = parseInt(req.params.id);
    const articalIndex = articles.findIndex(a => a.id === articalId);   
    if (articalIndex === -1) {
        return res.status(404).json({ error: "Artical not found" });
    }
    articles.splice(articalIndex, 1);
    res.status(204).send();
};

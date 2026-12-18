"use client"
import { createContext, ReactNode, useContext, useState } from "react";

export type AlbumPreview = {
    collectionId: number;
    artistName: string;
    collectionName: string;
    artworkUrl100: string;
}

export type AlbumDetail = {
    collectionId: number;
    artistName: string;
    collectionName: string;
    artworkUrl100: string;
    country: string;
    releaseDate: string;
}

export type AlbumDetailVector = {
    resultCount: number,
    results: [{
        collectionId: number;
        artistName: string;
        collectionName: string;
        artworkUrl100: string;
        country: string;
        releaseDate: string;
    }];
}

//-----

export type VideogamePreview = {
    _id: string;
    title: {
        en: string;
        es: string;
    }
    platform: string;
    disc: string;
}
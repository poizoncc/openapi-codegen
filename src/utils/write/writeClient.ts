import { resolve } from 'path';

import type { Client } from '../../client/interfaces/Client';
import type { Indent } from '../../Indent';
import { mkdir, rmdir } from '../fileSystem';
import { isDefined } from '../guards/isDefined';
import { isSubDirectory } from '../isSubdirectory';
import type { Templates } from '../handlebars/registerHandlebarTemplates';
import { writeClientClass } from './writeClientClass';
import { writeClientIndex } from './writeClientIndex';
import { writeClientModels } from './writeClientModels';
import { writeClientSchemas } from './writeClientSchemas';
import { writeClientServices } from './writeClientServices';

/**
 * Write our OpenAPI client, using the given templates at the given output
 * @param client Client object with all the models, services, etc.
 * @param templates Templates wrapper with all loaded Handlebars templates
 * @param output The relative location of the output directory
 * @param useOptions Use options or arguments functions
 * @param useUnionTypes Use union types instead of enums
 * @param exportServices Generate services
 * @param exportModels Generate models
 * @param exportSchemas Generate schemas
 * @param indent Indentation options (4, 2 or tab)
 * @param postfixServices Service name postfix
 * @param postfixModels Model name postfix
 * @param clientName Custom client class name
 */
export const writeClient = async (
    client: Client,
    templates: Templates,
    output: string,
    useOptions: boolean,
    useUnionTypes: boolean,
    withCredentials: boolean,
    exportServices: boolean,
    exportModels: boolean,
    exportSchemas: boolean,
    indent: Indent,
    postfixServices: string,
    postfixModels: string,
    clientName?: string
): Promise<void> => {
    const outputPath = resolve(process.cwd(), output);
    const outputPathModels = resolve(outputPath, 'models');
    const outputPathSchemas = resolve(outputPath, 'schemas');
    const outputPathServices = resolve(outputPath, 'services');

    if (!isSubDirectory(process.cwd(), output)) {
        throw new Error(`Output folder is not a subdirectory of the current working directory`);
    }

    if (exportServices) {
        await rmdir(outputPathServices);
        await mkdir(outputPathServices);
        await writeClientServices(
            client.services,
            templates,
            outputPathServices,
            useUnionTypes,
            withCredentials,
            useOptions,
            indent,
            postfixServices,
            clientName
        );
    }

    if (exportSchemas) {
        await rmdir(outputPathSchemas);
        await mkdir(outputPathSchemas);
        await writeClientSchemas(
            client.models,
            templates,
            outputPathSchemas,
            useUnionTypes,
            withCredentials,
            indent
        );
    }

    if (exportModels) {
        await rmdir(outputPathModels);
        await mkdir(outputPathModels);
        await writeClientModels(client.models, templates, outputPathModels, useUnionTypes, indent);
    }

    if (isDefined(clientName)) {
        await mkdir(outputPath);
        await writeClientClass(client, templates, outputPath, clientName, indent, postfixServices);
    }

    if (exportServices || exportSchemas || exportModels) {
        await mkdir(outputPath);
        await writeClientIndex(
            client,
            templates,
            outputPath,
            useUnionTypes,
            withCredentials,
            exportServices,
            exportModels,
            exportSchemas,
            postfixServices,
            postfixModels,
            clientName
        );
    }
};

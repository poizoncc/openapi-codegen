import { resolve } from 'path';

import type { Client } from '../../client/interfaces/Client';
import type { Indent } from '../../Indent';
import { writeFile } from '../fileSystem';
import { formatCode as f } from '../format/formatCode';
import { formatIndentation as i } from '../format/formatIndentation';
import type { Templates } from '../handlebars/registerHandlebarTemplates';
import { sortModelsByName } from '../postProcess/sortModelsByName';
import { sortServicesByName } from '../postProcess/sortServicesByName';

/**
 * Generate the OpenAPI client class using the Handlebar template and write it to disk.
 * @param client Client object, containing, models, schemas and services
 * @param templates The loaded handlebar templates
 * @param outputPath Directory to write the generated files to
 * @param clientName Custom client class name
 * @param indent Indentation options (4, 2 or tab)
 * @param postfix Service name postfix
 */
export const writeClientClass = async (
    client: Client,
    templates: Templates,
    outputPath: string,
    clientName: string,
    indent: Indent,
    postfix: string
): Promise<void> => {
    const templateResult = templates.client({
        clientName,
        postfix,
        server: client.server,
        version: client.version,
        models: sortModelsByName(client.models),
        services: sortServicesByName(client.services),
    });

    await writeFile(resolve(outputPath, `${clientName}.ts`), i(f(templateResult), indent));
};

import type { Model } from '../../client/interfaces/Model';
import { sort } from '../array/sort';
import { unique } from '../array/unique';

/**
 * Set unique imports, sorted by name
 * @param model The model that is post-processed
 */
export const postProcessModelImports = (model: Model): string[] =>
    model.imports
        .filter(unique)
        .sort(sort)
        .filter(name => model.name !== name);

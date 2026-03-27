import type { Service } from '../../client/interfaces/Service';
import { sort } from '../array/sort';
import { unique } from '../array/unique';

/**
 * Set unique imports, sorted by name
 * @param service
 */
export const postProcessServiceImports = (service: Service): string[] =>
    service.imports.filter(unique).sort(sort);

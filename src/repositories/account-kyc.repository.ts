import prisma from "../lib/prisma";
import {KYCStatus} from "../generated/prisma/enums";

export const accountKycRepository = {
    update: (id: string, kyc_status: KYCStatus) => {
        return prisma.customers.update({
            where: { id },
            data: {
                kyc_status
            }
        })
    }
};
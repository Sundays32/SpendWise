
import mongoose, {
    Schema,
    Types,
    Document,
} from 'mongoose';

export interface ICategory extends Document {
    user: Types.ObjectId;
    name: string;
    description?: string;
    icon: string;
    color: string;

    image?: {
        url: string;
        publicId: string;
    };

    subcategories: string[];

    createdAt: Date;
    updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },

        description: {
            type: String,
            trim: true,
            maxlength: 250,
        },

        icon: {
            type: String,
            required: true,
            trim: true,
            default: 'receipt',
        },

        color: {
            type: String,
            required: true,
            trim: true,
            default: '#A87945',
        },

        image: {
            url: {
                type: String,
                trim: true,
            },
            publicId: {
                type: String,
                trim: true,
            },
        },

        subcategories: {
            type: [String],
            default: [],
            validate: {
                validator: (values: string[]) => {
                    return values.every(
                        (value) =>
                            typeof value === 'string' &&
                            value.trim().length >= 2 &&
                            value.trim().length <= 50
                    );
                },
                message: 'Subcategories must contain between 2 and 50 characters.',
            },
        },
    },
    {
        timestamps: true,
    }
);

// A user cannot create duplicate category names.
categorySchema.index(
    { user: 1, name: 1 },
    { unique: true }
);

export const Category = mongoose.model<ICategory>(
    'Category',
    categorySchema
);

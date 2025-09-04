import { RequestHandler } from "express";
import { StandardResponse } from "../utils/interfaces/StandardResponse";
import { IProperty } from "../utils/interfaces/IProperty";
import PropertyModel from '../models/Property';
import UserModel from '../models/User';
import { createEmbedding } from "../utils/embed";
import { IPerson } from "../utils/interfaces/IPerson";

interface PropertySearchTextQuery {
  query: string;
}

export const get_Properties: RequestHandler<
  unknown,
  StandardResponse<{
    properties: IProperty[];
    totalItems: number;
    totalPages: number;
    currentPage: number;
  }>,
  unknown,
  { page: string }
> = async (req, res, next) => {
  try {
    const page = +req.query.page || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const baseQuery =
      req.user?.role === "admin"
        ? {}
        : {
            $or: [
              { ownerUserIds: req.user?._id },
              { tenantUserIds: req.user?._id },
              { userId: req.user?._id },
            ],
          };

    const [properties, totalItems] = await Promise.all([
      PropertyModel.find(baseQuery).skip(skip).limit(limit).sort({ createdAt: -1 }),
      PropertyModel.countDocuments(baseQuery),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    res.json({
      success: true,
      data: {
        properties,
        totalItems,
        totalPages,
        currentPage: page,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const get_property: RequestHandler<{ property_id: string; }, StandardResponse<IProperty | null>> = async (req, res, next) => {
    try {
        const { property_id } = req.params;
        if(req.user?.role === 'admin'){
            const results = await PropertyModel.findOne({ _id: property_id});
            res.json({ success: true, data: results });
        }else{
            const results = await PropertyModel.findOne({ _id: property_id, $or:[
                                                            {ownerUserIds: req.user?._id},
                                                            {tenantUserIds: req.user?._id},
                                                            {userId: req.user?._id}
                                                        ]});
            res.json({ success: true, data: results });
        }
        
    } catch (err) {
        next(err);
    }
};

export const post_property: RequestHandler<unknown, StandardResponse<string>, IProperty> = async (req, res, next) => {
    try {
        if(req.user?.role === 'admin' || req.user?.role === 'agent'){
          const description = `${req.body.propertyName}, ${req.body.city}, ${req.body.state}, ${req.body.sizeSqFt} sqft, ${req.body.bedrooms} BR, ${req.body.bathrooms} BA`;
          const embedding = await createEmbedding(description);
            const ownersBody = req.body.owners;
            let owners: IPerson[];

            if (typeof ownersBody === 'string') {
              owners = JSON.parse(ownersBody);
            } else {
              owners = ownersBody;
            }

            const tenantBody = req.body.tenants;
            let tenants: IPerson[] = [];

            if (tenantBody) {
              if (typeof tenantBody === 'string') {
                tenants.push(JSON.parse(tenantBody));
              } else {
                tenants = tenantBody;
              }
            }

            const results = await PropertyModel.create({
                ...req.body,
                cover_picture: req.file?.filename,
                pictures: req.file?.path,
                embedding,
                owners,
                tenants,
                userId: req.user?._id
            });
            res.json({ success: true, data: results._id.toString() });
        }        
    } catch (err) {
        next(err);
    }
};

export const put_property: RequestHandler<{ property_id: string; }, StandardResponse<number>, IProperty> = async (req, res, next) => {
    try {
        const { property_id } = req.params;
        const description = `${req.body.propertyName}, ${req.body.city}, ${req.body.state}, ${req.body.sizeSqFt} sqft, ${req.body.bedrooms} BR, ${req.body.bathrooms} BA`;
        const embedding = await createEmbedding(description);
        const ownersBody = req.body.owners;
        let owners: IPerson[];

        if (typeof ownersBody === 'string') {
          owners = JSON.parse(ownersBody);
        } else {
          owners = ownersBody;
        }

        const tenantBody = req.body.tenants;
        let tenants: IPerson[] = [];
              
        if (tenantBody) {
          if (typeof tenantBody === 'string') {
            tenants = JSON.parse(tenantBody);
          } else {
            tenants = tenantBody;
          }
        }

        const updated = {
          ...req.body,
          cover_picture: req.file?.filename,
          pictures: req.file?.path,
          embedding,
          owners,
          tenants,
          userId: req.user?._id
      };

        if(req.user?.role === 'admin'){
            const results = await PropertyModel.updateOne(
                { _id: property_id },
                { $set: updated }
            );
            res.status(200).json({ success: true, data: results.modifiedCount });
        }else{
            const results = await PropertyModel.updateOne(
                { _id: property_id, userId: req.user?._id },
                { $set: updated }
            );
            res.status(200).json({ success: true, data: results.modifiedCount });
        }
        
    } catch (err) {
        next(err);
    }
};

export const delete_property: RequestHandler<{ property_id: string; }, StandardResponse<number>> = async (req, res, next) => {
    try {
        const { property_id } = req.params;

        if(req.user?.role === 'admin'){
            const results = await PropertyModel.deleteOne({ _id: property_id,});
            res.status(200).json({ success: true, data: results.deletedCount });
        }else{
            const results = await PropertyModel.deleteOne({ _id: property_id, userId: req.user?._id });
            res.status(200).json({ success: true, data: results.deletedCount });
        }
        
    } catch (err) {
        next(err);
    }
};

export const searchPropertiesByText: RequestHandler<unknown, StandardResponse<IProperty[]>, unknown, PropertySearchTextQuery> = async (req, res, next) => {
  try {
    const { query } = req.query;

    const results = await PropertyModel.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    )
    .sort({ score: { $meta: 'textScore' } })
    .limit(20);

    res.json({ success: true, data: results });
  } catch (error) {
    next(error);
  }
};

export const getTotalProperties: RequestHandler<unknown, StandardResponse<number>> = async (req, res, next) => {
  try {
    const count = await PropertyModel.countDocuments();
    res.json({ success: true, data: count });
  } catch (err) {
    next(err);
  }
};

export const getTotalRentThisMonth: RequestHandler<unknown,StandardResponse<number>> = async (req, res, next) => {
  try {
    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

    const totalRent = await PropertyModel.aggregate([
      {
        $match: {
          rentPrice: { $gt: 0 },
          tenants: { $ne: [] },
          updatedAt: { $gte: startOfMonth }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$rentPrice" }
        }
      }
    ]);

    res.json({ success: true, data: totalRent[0]?.total || 0 });
  } catch (err) {
    next(err);
  }
};